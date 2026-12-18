import { useEffect } from 'react'

const cardSelector = '[data-navigable-card]'

type ArrowDirection = 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'ArrowDown'

const arrowDirections: string[] = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown']

function getCardCenter(card: Element) {
  const cardRect = card.getBoundingClientRect()
  return { x: cardRect.left + cardRect.width / 2, y: cardRect.top + cardRect.height / 2, height: cardRect.height, width: cardRect.width }
}

// The nearest card in the direction of the arrow: same row for left and right, same column (or close) for up and down
function findNeighborCard(currentCard: Element, direction: ArrowDirection): HTMLElement | null {
  const currentCenter = getCardCenter(currentCard)
  let nearestCard: HTMLElement | null = null
  let nearestDistance = Infinity

  document.querySelectorAll<HTMLElement>(cardSelector).forEach((candidateCard) => {
    if (candidateCard === currentCard || candidateCard.getClientRects().length === 0) {
      return
    }

    const candidateCenter = getCardCenter(candidateCard)
    const horizontalGap = candidateCenter.x - currentCenter.x
    const verticalGap = candidateCenter.y - currentCenter.y
    const isInSameRow = Math.abs(verticalGap) < currentCenter.height / 2
    let distance = Infinity

    if (direction === 'ArrowRight' && isInSameRow && horizontalGap > currentCenter.width / 2) {
      distance = horizontalGap
    } else if (direction === 'ArrowLeft' && isInSameRow && horizontalGap < -currentCenter.width / 2) {
      distance = -horizontalGap
    } else if (direction === 'ArrowDown' && verticalGap > currentCenter.height / 2) {
      distance = verticalGap + Math.abs(horizontalGap) * 2
    } else if (direction === 'ArrowUp' && verticalGap < -currentCenter.height / 2) {
      distance = -verticalGap + Math.abs(horizontalGap) * 2
    }

    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestCard = candidateCard
    }
  })

  return nearestCard
}

// With the focus on a card, the arrow keys move it to the nearby cards (Tab keeps working as usual)
export function useCardArrowNavigation() {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!arrowDirections.includes(event.key) || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) {
        return
      }

      const focusedElement = document.activeElement
      const currentCard = focusedElement instanceof HTMLElement ? focusedElement.closest(cardSelector) : null
      if (currentCard === null) {
        return
      }

      const neighborCard = findNeighborCard(currentCard, event.key as ArrowDirection)
      if (neighborCard === null) {
        return
      }

      // The first button or link of a card is its play button (or the card itself for an artist)
      const elementToFocus = neighborCard.matches('a') ? neighborCard : neighborCard.querySelector<HTMLElement>('button, a')
      elementToFocus?.focus()
      event.preventDefault()
    }

    // In the capture phase, so that the player shortcuts see that the arrow has already been used
    document.addEventListener('keydown', handleKeyDown, true)

    return () => document.removeEventListener('keydown', handleKeyDown, true)
  }, [])
}
