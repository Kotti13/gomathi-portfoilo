import { revalidatePath } from 'next/cache'
import type { CollectionConfig, GlobalConfig } from 'payload'

/** Refresh all cached frontend pages after content changes in Payload. */
const refresh = () => {
  try {
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside Next (e.g. seed scripts); nothing cached to refresh.
  }
}

export const withRevalidate = <T extends CollectionConfig | GlobalConfig>(cfg: T): T => ({
  ...cfg,
  hooks: {
    ...cfg.hooks,
    afterChange: [...((cfg.hooks as any)?.afterChange || []), () => refresh()],
  } as any,
})

export const refreshOnDelete = <T extends CollectionConfig>(cfg: T): T => ({
  ...cfg,
  hooks: {
    ...cfg.hooks,
    afterDelete: [...((cfg.hooks as any)?.afterDelete || []), () => refresh()],
  } as any,
})
