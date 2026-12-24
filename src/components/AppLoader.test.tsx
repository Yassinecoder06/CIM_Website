import { act, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppLoader } from './AppLoader'

describe('AppLoader', () => {
  beforeEach(() => { vi.useFakeTimers() })
  afterEach(() => { vi.useRealTimers() })

  it('finishes on pages without the 3D bike', () => {
    const onDone = vi.fn()
    render(<AppLoader onDone={onDone} waitForBike={false} />)
    act(() => { vi.advanceTimersByTime(10_000) })
    expect(onDone).toHaveBeenCalledOnce()
  })

  it('waits for the bike on pages that show it', () => {
    const onDone = vi.fn()
    render(<AppLoader onDone={onDone} waitForBike />)
    act(() => { vi.advanceTimersByTime(10_000) })
    expect(onDone).not.toHaveBeenCalled()
    act(() => {
      window.dispatchEvent(new CustomEvent('cim:bike-ready'))
      vi.advanceTimersByTime(2_000)
    })
    expect(onDone).toHaveBeenCalledOnce()
  })
})
