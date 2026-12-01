import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Mosaic from './components/Mosaic'
import Modal from './components/Modal'
import ModalInner from './components/ModalInner'
import { PointerTracker } from './core/PointerTracker'
import type { Point, Size } from './core/PointerTracker'
import { GlobalStyle } from './styles'

interface PendingSample {
  point: Point
  surface: Size
}

const App = () => {
  const trackerRef = useRef(new PointerTracker(3))
  const pendingRef = useRef<PendingSample | null>(null)
  const frameRef = useRef<number | null>(null)
  const [distance, setDistance] = useState(1)
  const [showModal, setShowModal] = useState(false)

  /**
   * One handler for mouse, touch and pen. Pointer events replace the old
   * mousemove + touchmove pair: no emulated mouse events after a tap, no
   * passive-listener restrictions, and with `touch-action: none` on the
   * surface the browser keeps streaming moves instead of taking the gesture
   * over for scrolling. Samples are coalesced to one state update per frame.
   */
  const handlePointer = useCallback((event: PointerEvent<HTMLElement>) => {
    // Measure the surface that is actually receiving the touch, not
    // window.innerHeight, which jumps while iOS Safari's toolbars animate.
    const rect = event.currentTarget.getBoundingClientRect()
    pendingRef.current = {
      point: { x: event.clientX - rect.left, y: event.clientY - rect.top },
      surface: { width: rect.width, height: rect.height }
    }

    if (frameRef.current !== null) return

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = null
      const sample = pendingRef.current
      if (!sample) return
      pendingRef.current = null
      setDistance(trackerRef.current.calculate(sample.point, sample.surface))
    })
  }, [])

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
        frameRef.current = null
      }
    }
  }, [])

  const toggleModal = () => {
    setShowModal((current) => !current)
  }

  return (
    <>
      <GlobalStyle />
      {showModal && (
        <Modal toggleModal={toggleModal}>
          <ModalInner />
        </Modal>
      )}
      <Header />
      <Footer />
      <Mosaic
        distance={distance}
        glow={1 - distance}
        onPointer={handlePointer}
        onSignUpClick={toggleModal}
      />
    </>
  )
}

export default App
