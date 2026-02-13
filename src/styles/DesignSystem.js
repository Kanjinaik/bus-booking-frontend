import styled, { css } from 'styled-components';

// Color Palette
export const colors = {
  primary: {
    50: '#e3f2fd',
    100: '#bbdefb',
    200: '#90caf9',
    300: '#64b5f6',
    400: '#42a5f5',
    500: '#2196f3',
    600: '#1e88e5',
    700: '#1976d2',
    800: '#1565c0',
    900: '#0d47a1',
  },
  secondary: {
    50: '#fce4ec',
    100: '#f8bbd9',
    200: '#f48fb1',
    300: '#f06292',
    400: '#ec407a',
    500: '#e91e63',
    600: '#d81b60',
    700: '#c2185b',
    800: '#ad1457',
    900: '#880e4f',
  },
  success: {
    50: '#e8f5e8',
    100: '#c8e6c9',
    200: '#a5d6a7',
    300: '#81c784',
    400: '#66bb6a',
    500: '#4caf50',
    600: '#43a047',
    700: '#388e3c',
    800: '#2e7d32',
    900: '#1b5e20',
  },
  warning: {
    50: '#fff3e0',
    100: '#ffe0b2',
    200: '#ffcc80',
    300: '#ffb74d',
    400: '#ffa726',
    500: '#ff9800',
    600: '#fb8c00',
    700: '#f57c00',
    800: '#ef6c00',
    900: '#e65100',
  },
  error: {
    50: '#ffebee',
    100: '#ffcdd2',
    200: '#ef9a9a',
    300: '#e57373',
    400: '#ef5350',
    500: '#f44336',
    600: '#e53935',
    700: '#d32f2f',
    800: '#c62828',
    900: '#b71c1c',
  },
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#eeeeee',
    300: '#e0e0e0',
    400: '#bdbdbd',
    500: '#9e9e9e',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  }
};

// Typography
export const typography = {
  fontFamily: {
    primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    secondary: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  }
};

// Spacing
export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
};

// Breakpoints
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

// Shadow
export const shadow = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  base: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
};

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '0.125rem',
  base: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
};

// Styled Components
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${spacing[4]};
  
  @media (min-width: ${breakpoints.sm}) {
    padding: 0 ${spacing[6]};
  }
  
  @media (min-width: ${breakpoints.lg}) {
    padding: 0 ${spacing[8]};
  }
`;

export const Card = styled.div`
  background: white;
  border-radius: ${borderRadius.xl};
  box-shadow: ${shadow.md};
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: ${shadow.xl};
  }
`;

export const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing[3]} ${spacing[6]};
  border: none;
  border-radius: ${borderRadius.lg};
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.base};
  font-weight: ${typography.fontWeight.medium};
  line-height: ${typography.lineHeight.normal};
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  
  ${props => {
    switch (props.variant) {
      case 'primary':
        return css`
          background: linear-gradient(135deg, ${colors.primary[500]}, ${colors.primary[600]});
          color: white;
          
          &:hover {
            background: linear-gradient(135deg, ${colors.primary[600]}, ${colors.primary[700]});
            transform: translateY(-2px);
            box-shadow: ${shadow.lg};
          }
          
          &:active {
            transform: translateY(0);
          }
        `;
      case 'secondary':
        return css`
          background: ${colors.neutral[100]};
          color: ${colors.neutral[700]};
          border: 1px solid ${colors.neutral[300]};
          
          &:hover {
            background: ${colors.primary[100]};
            border-color: ${colors.primary[600]};
          }
        `;
      case 'outline':
        return css`
          background: transparent;
          color: ${colors.primary[500]};
          border: 2px solid ${colors.primary[500]};
          
          &:hover {
            background: ${colors.primary[50]};
          }
        `;
      case 'ghost':
        return css`
          background: transparent;
          color: ${colors.neutral[600]};
          
          &:hover {
            background: ${colors.neutral[100]};
            color: ${colors.neutral[700]};
          }
        `;
      default:
        return css`
          background: ${colors.primary[500]};
          color: white;
        `;
    }
  }}
  
  ${props => props.size === 'sm' && css`
    padding: ${spacing[2]} ${spacing[4]};
    font-size: ${typography.fontSize.sm};
  `}
  
  ${props => props.size === 'lg' && css`
    padding: ${spacing[4]} ${spacing[8]};
    font-size: ${typography.fontSize.lg};
  `}
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: ${spacing[3]} ${spacing[4]};
  border: 2px solid ${colors.neutral[200]};
  border-radius: ${borderRadius.lg};
  font-family: ${typography.fontFamily.primary};
  font-size: ${typography.fontSize.base};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:focus {
    outline: none;
    border-color: ${colors.primary[500]};
    box-shadow: 0 0 0 3px ${colors.primary[100]};
  }
  
  &::placeholder {
    color: ${colors.neutral[400]};
  }
  
  ${props => props.error && css`
    border-color: ${colors.error[500]};
    
    &:focus {
      border-color: ${colors.error[500]};
      box-shadow: 0 0 0 3px ${colors.error[100]};
    }
  `}
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: ${spacing[1]} ${spacing[3]};
  border-radius: ${borderRadius.full};
  font-size: ${typography.fontSize.xs};
  font-weight: ${typography.fontWeight.semibold};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  
  ${props => {
    switch (props.variant) {
      case 'success':
        return css`
          background: ${colors.success[100]};
          color: ${colors.success[700]};
        `;
      case 'warning':
        return css`
          background: ${colors.warning[100]};
          color: ${colors.warning[700]};
        `;
      case 'error':
        return css`
          background: ${colors.error[100]};
          color: ${colors.error[700]};
        `;
      case 'info':
        return css`
          background: ${colors.primary[100]};
          color: ${colors.primary[700]};
        `;
      default:
        return css`
          background: ${colors.neutral[100]};
          color: ${colors.neutral[700]};
        `;
    }
  }}
`;

export const GradientText = styled.span`
  background: linear-gradient(135deg, ${colors.primary[500]}, ${colors.secondary[500]});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: ${typography.fontWeight.bold};
`;

export const AnimatedContainer = styled.div`
  animation: fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const LoadingSpinner = styled.div`
  width: ${props => props.size || '40px'};
  height: ${props => props.size || '40px'};
  border: 3px solid ${colors.neutral[200]};
  border-top: 3px solid ${colors.primary[500]};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export const GlassEffect = styled.div`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

export const ResponsiveGrid = styled.div`
  display: grid;
  gap: ${spacing[6]};
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  
  @media (min-width: ${breakpoints.md}) {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }
  
  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  }
`;

// Animation variants for Framer Motion
export const fadeInUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
};

export const fadeInDownVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
};

export const fadeInLeftVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
};

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } }
};
