import styled from 'styled-components'
import LogoSVG from './logo.svg?react'
import { Marginals } from '../../styles'

export const Logo = styled(LogoSVG)`
  height: auto;
  width: 240px;
  max-width: 42vw;

  @media (max-width: 900px) {
    width: 190px;
  }

  @media (max-width: 480px) {
    width: 148px;
  }
`

export const Header = styled.header`
  ${Marginals}
  align-items: center;
  justify-content: flex-start;
  top: 0;
  padding: calc(28px + var(--sat)) calc(40px + var(--sar)) 28px calc(40px + var(--sal));

  @media (max-width: 900px) {
    padding: calc(22px + var(--sat)) calc(28px + var(--sar)) 22px calc(28px + var(--sal));
  }

  @media (max-width: 480px) {
    padding: calc(16px + var(--sat)) calc(18px + var(--sar)) 16px calc(18px + var(--sal));
  }
`
