'use client'

import React, { createContext, useContext } from 'react'
import { resolveUI, type UILabels } from '@/lib/uiLabels'

const Ctx = createContext<UILabels>(resolveUI(null))

export function UILabelsProvider({ value, children }: { value: UILabels; children: React.ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

/** Client components: read UI text edited in Payload. */
export const useUI = () => useContext(Ctx)
