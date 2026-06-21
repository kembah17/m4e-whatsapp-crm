import { Metadata } from 'next'
import { content } from '@/app/content'
import PackagePage from '../PackagePage'

const data = content.packagePages['online-presence']

export const metadata: Metadata = {
  title: data.meta.title,
  description: data.meta.description,
}

export default function Page() {
  return <PackagePage data={data} />
}
