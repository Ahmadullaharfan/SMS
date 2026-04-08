import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

export function ToolbarSidebarToggle() {
  return (
    <Button variant="outline" size="sm" className="gap-2">
      <Menu className="h-4 w-4" />
      <span className="hidden sm:inline">Toggle</span>
    </Button>
  )
}
