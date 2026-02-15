import { Monitor, Moon, Sun } from 'lucide-react'
import { useRouteContext, useRouter } from '@tanstack/react-router'
import { Button } from './ui/button'
import type { Theme } from '@/lib/theme'
import { setThemeServerFn } from '@/lib/theme'

const themes: Theme[] = ['light', 'dark', 'auto']

export function ModeToggle() {
  const { theme } = useRouteContext({ from: '__root__' })
  const router = useRouter()

  function toggleTheme() {
    const next = themes[(themes.indexOf(theme) + 1) % themes.length]
    setThemeServerFn({ data: next }).then(() => router.invalidate())
  }

  return (
    <Button
      className={'absolute top-4 right-4'}
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? <Moon /> : theme === 'light' ? <Sun /> : <Monitor />}
    </Button>
  )
}
