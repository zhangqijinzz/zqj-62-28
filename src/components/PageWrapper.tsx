import AnimatedPage from './AnimatedPage'
import type { AnimatedPageProps } from './AnimatedPage'

interface PageWrapperProps extends Omit<AnimatedPageProps, 'children'> {
  children: AnimatedPageProps['children']
}

export default function PageWrapper({ children, ...props }: PageWrapperProps) {
  return <AnimatedPage {...props}>{children}</AnimatedPage>
}
