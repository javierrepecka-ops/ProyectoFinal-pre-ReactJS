import { Link } from 'react-router-dom'
import styled from 'styled-components'

// Componentes estilizados con styled-components (Requerimiento #3).

export const CartLink = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  text-decoration: none;
  font-size: 1.4rem;
  line-height: 1;
`

export const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -12px;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: #d52b1e;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`

export const SocialRow = styled.div`
  display: flex;
  gap: 0.9rem;
  margin-top: 0.75rem;
  font-size: 1.25rem;

  a {
    color: inherit;
    transition: opacity 0.2s ease;
  }

  a:hover {
    opacity: 0.65;
  }
`
