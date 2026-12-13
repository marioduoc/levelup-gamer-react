import { render, screen } from '@testing-library/react'
import Nosotros from './Nosotros.jsx'

describe('Nosotros', () => {
  it('muestra misión, visión, desarrolladores y el video embebido', () => {
    render(<Nosotros />)
    expect(screen.getByRole('heading', { name: 'Misión' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Visión' })).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Desarrolladores' })).toBeInTheDocument()
    expect(screen.getByText('Mario Araus')).toBeInTheDocument()

    const video = screen.getByTitle('Video de Level-Up Gamer')
    expect(video.tagName).toBe('IFRAME')
    expect(video).toHaveAttribute('src', expect.stringContaining('youtube.com/embed/'))
  })
})
