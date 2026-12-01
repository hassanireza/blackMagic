import { describe, expect, it } from 'vitest'
import { MosaicGrid } from '../MosaicGrid'

describe('MosaicGrid', () => {
  it('builds a coordinate for every tile in the grid', () => {
    const grid = new MosaicGrid(4, 6)
    const coordinates = grid.buildCoordinates()
    expect(coordinates).toHaveLength(24)
    expect(coordinates[0]).toEqual({ x: 0, y: 0 })
    expect(coordinates[coordinates.length - 1]).toEqual({ x: 3, y: 5 })
  })

  it('builds a drift vector for every tile', () => {
    const grid = new MosaicGrid(4, 6)
    const drifts = grid.buildAllDrifts()
    expect(drifts).toHaveLength(24)
    drifts.forEach((drift) => {
      expect(typeof drift.driftX).toBe('number')
      expect(typeof drift.driftY).toBe('number')
    })
  })

  it('fits the mosaic to the width of a portrait phone in whole pixels', () => {
    const grid = new MosaicGrid(4, 6)
    const tile = grid.fitTileSize({ width: 390, height: 844 })
    expect(Number.isInteger(tile)).toBe(true)
    expect(tile * 4).toBeLessThanOrEqual(390 - 32)
    expect(tile).toBeGreaterThan(80)
  })

  it('is limited by height on short screens and capped on large ones', () => {
    const grid = new MosaicGrid(4, 6)
    expect(grid.fitTileSize({ width: 360, height: 640 })).toBeLessThan(80)
    expect(grid.fitTileSize({ width: 1920, height: 1080 })).toBe(100)
  })

  it('never returns less than the minimum tile size', () => {
    const grid = new MosaicGrid(4, 6)
    expect(grid.fitTileSize({ width: 100, height: 100 })).toBe(32)
  })
})
