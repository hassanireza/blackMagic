import styled from 'styled-components'

interface TileStyleProps {
  $initialX: number
  $initialY: number
  $movedX: number
  $movedY: number
}

export const Tile = styled.div.attrs<TileStyleProps>(({ $movedX, $movedY }) => ({
  style: {
    // Drift is authored for a 100px tile; express it in tile units so it
    // scales with --tile and stays on screen on phones.
    transform: `translate(calc(var(--tile) * ${($movedX / 100).toFixed(4)}), calc(var(--tile) * ${($movedY / 100).toFixed(4)}))`
  }
}))<TileStyleProps>`
  background-image: url(${import.meta.env.BASE_URL}image.webp);
  background-position: ${({ $initialX, $initialY }) => `calc(var(--tile) * -${$initialX}) calc(var(--tile) * -${$initialY})`};
  background-size: calc(var(--tile) * 4) calc(var(--tile) * 6);
  height: var(--tile);
  width: var(--tile);
  position: relative;
  will-change: transform;
  pointer-events: none;
  transition: transform 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);
`
