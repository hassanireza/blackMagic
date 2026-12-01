import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, PointerEventHandler } from 'react'
import { ImageContainer, Wrapper, Button } from '../../styles'
import { MosaicGrid } from '../../core/MosaicGrid'
import MosaicTile from './Tile'

interface MosaicProps {
  distance: number
  glow: number
  onPointer: PointerEventHandler<HTMLElement>
  onSignUpClick: () => void
}

const grid = new MosaicGrid(4, 6)

const Mosaic = ({ distance, glow, onPointer, onSignUpClick }: MosaicProps) => {
  const drifts = useMemo(() => grid.buildAllDrifts(), [])
  const surfaceRef = useRef<HTMLElement>(null)
  const [tile, setTile] = useState(() =>
    grid.fitTileSize({ width: window.innerWidth, height: window.innerHeight })
  )

  // Size the mosaic from the surface that is really visible, so it fills the
  // phone screen and follows rotation and toolbar changes.
  useLayoutEffect(() => {
    const surface = surfaceRef.current
    if (!surface) return

    const measure = () => {
      const { width, height } = surface.getBoundingClientRect()
      setTile(grid.fitTileSize({ width, height }))
    }

    measure()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(surface)
    return () => observer.disconnect()
  }, [])

  const tileStyle = { '--tile': `${tile}px` } as CSSProperties

  return (
    <Wrapper ref={surfaceRef} onPointerDown={onPointer} onPointerMove={onPointer} $glow={glow}>
      <ImageContainer $isTogether={distance < 0.001} style={tileStyle}>
        <Button onClick={onSignUpClick}>Sign up for updates</Button>
        {drifts.map((drift, index) => (
          <MosaicTile key={index} drift={drift} percent={distance} />
        ))}
      </ImageContainer>
    </Wrapper>
  )
}

export default Mosaic
