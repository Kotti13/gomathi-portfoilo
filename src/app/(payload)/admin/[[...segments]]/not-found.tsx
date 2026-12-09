/* eslint-disable @typescript-eslint/no-explicit-any */
import { NotFoundPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type Args = {
  params: Promise<{ segments: string[] }>
  searchParams: Promise<{ [key: string]: string | string[] }>
}

export const generateMetadata = ({ params, searchParams }: Args) =>
  generatePageMetadata({ config: import('@payload-config') as any, params, searchParams })

const NotFound = ({ params, searchParams }: Args) =>
  NotFoundPage({ config: import('@payload-config') as any, importMap, params, searchParams })

export default NotFound
