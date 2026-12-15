import styled from 'styled-components'

export const Frame = styled.div`
  position: relative;
  isolation: isolate;
  width: 100%;
  height: min(56vh, 470px);
  min-height: 300px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.colors.surfaceAlt};

  @media (max-width: ${({ theme }) => theme.bp.sm}) {
    height: 355px;
  }

  .map {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 0;
  }

  /* Evita que estilos globais deformem os tiles do Leaflet. */
  .leaflet-container {
    font: 12px/1.5 ${({ theme }) => theme.font.family};
  }
  .leaflet-container img,
  .leaflet-container svg {
    max-width: none !important;
    max-height: none !important;
  }
  .leaflet-popup-content {
    color: #142b3c;
  }
`
