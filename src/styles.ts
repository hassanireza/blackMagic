import styled, { createGlobalStyle, css, keyframes } from 'styled-components'

export const emerge = keyframes`
  from {
    opacity: 0;
    filter: blur(6px);
  }
  to {
    opacity: 1;
    filter: blur(0);
  }
`

export const GlobalStyle = createGlobalStyle`
  :root {
    --tile: 100px;
    --sat: env(safe-area-inset-top, 0px);
    --sar: env(safe-area-inset-right, 0px);
    --sab: env(safe-area-inset-bottom, 0px);
    --sal: env(safe-area-inset-left, 0px);
    --bg: #0a0a0c;
    --charcoal: #1c1e22;
    --shadow-blue: #12151c;
    --bone: #e8e4da;
    --silver: #8a8f92;
  }

  @keyframes glow {
    0% {
      box-shadow: rgba(138, 143, 146, 0.25) 0 0 0px;
    }

    100% {
      box-shadow: rgba(138, 143, 146, 0.55) 0 10px 120px;
    }
  }

  html {
    background: var(--bg);
    height: 100%;
    overscroll-behavior: none;
    -webkit-text-size-adjust: 100%;
  }

  /*
   * Pin the page to the visible viewport. "position: fixed; inset: 0" always
   * matches what is on screen, including while iOS Safari's toolbars collapse,
   * and it stops iOS from rubber-banding or panning the document under the
   * finger (overflow: hidden alone is not honoured for touch on iOS).
   */
  body {
    color: var(--bone);
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    overflow: hidden;
    overscroll-behavior: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -webkit-tap-highlight-color: transparent;
    background: var(--bg);
    font-family: 'Jost', sans-serif;
    font-weight: 300;
  }

  #root {
    position: absolute;
    inset: 0;
  }

  body::after {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 5;
    opacity: 0.05;
    mix-blend-mode: overlay;

    /* A full-screen blend layer over animating content is costly on phones. */
    @media (hover: none) {
      mix-blend-mode: normal;
      opacity: 0.03;
    }
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
  }
`

export const Marginals = css`
  box-sizing: border-box;
  display: flex;
  pointer-events: none;
  position: fixed;
  left: 0;
  right: 0;
  z-index: 1;
  animation: ${emerge} 1.4s cubic-bezier(0.16, 1, 0.3, 1) backwards;
`

export const AbsoluteCenter = css`
  left: 50%;
  top: 50%;
  position: absolute;
  transform: translate(-50%, -50%);
`

/*
 * The emerge animation and the "together" glow are declared in one list.
 * Previously the glow replaced the animation through an inline style, so
 * every time the tiles locked together or broke apart the browser restarted
 * the fade-in (opacity 0 + blur). Keeping "emerge" in both lists lets it
 * keep running untouched. "backwards" (not "both") also drops the leftover
 * filter layer once the fade-in is finished.
 *
 * --tile is set from JS (see Mosaic) so the image fits the real screen.
 */
export const ImageContainer = styled.div<{ $isTogether: boolean }>`
  display: flex;
  flex-wrap: wrap;
  position: relative;
  height: calc(var(--tile) * 6);
  width: calc(var(--tile) * 4);
  flex: none;
  animation: ${emerge} 1.8s cubic-bezier(0.16, 1, 0.3, 1) backwards${({ $isTogether }) =>
    $isTogether ? ', glow 3.6s infinite alternate' : ''};
`

export const Wrapper = styled.section.attrs<{ $glow: number }>(({ $glow }) => ({
  style: {
    backgroundColor: `hsl(220, 12%, ${4 + $glow * 6}%)`
  }
}))<{ $glow: number }>`
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  transition: background-color 0.4s cubic-bezier(0.22, 0.61, 0.36, 1);

  /*
   * Without touch-action the browser claims every drag as a page pan /
   * overscroll / pull-to-refresh gesture, then cancels the touch stream, so
   * the mosaic only reacts for a moment. "none" hands the whole gesture to
   * our pointer handlers.
   */
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
`

export const Button = styled.button`
  ${AbsoluteCenter}
  background: rgba(10, 10, 12, 0.55);
  border: 1px solid var(--silver);
  border-radius: 100%;
  box-sizing: border-box;
  color: var(--bone);
  cursor: pointer;
  font-family: 'Playfair Display', serif;
  font-size: 30px;
  font-weight: 500;
  letter-spacing: 2px;
  line-height: 1;
  text-transform: uppercase;
  padding: 25px 0 20px;
  width: 300px;
  z-index: 1;
  transition: box-shadow 1s cubic-bezier(0.22, 0.61, 0.36, 1), border-color 1s cubic-bezier(0.22, 0.61, 0.36, 1);

  touch-action: manipulation;

  /* Hover is "sticky" on touch screens, so only apply it where it is real. */
  @media (hover: hover) {
    &:hover {
      border-color: var(--bone);
      box-shadow: 0 0 50px rgba(138, 143, 146, 0.35);
    }
  }

  &:active {
    border-color: var(--bone);
  }

  @media (max-width: 700px) {
    font-size: 20px;
    width: 220px;
  }

  @media (max-width: 480px) {
    border-radius: 60px;
    font-size: 12px;
    letter-spacing: 1px;
    padding: 16px 8px;
    width: 168px;
  }
`
