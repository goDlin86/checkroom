'use client'

import Link from 'next/link'
import TagItems from './TagItems'
import LookItems from './LookItems'
import { tags } from '../lib/tags'
import { useState } from 'react'
import { Button } from 'glisse'

export default function Items({ items }) {
  const [isLook, setIsLook] = useState(false)

  return (
    <>
      <div className="flex my-1 justify-around">
        <Button><Link className="text-xl font-bold text-center" href="/items/add">Add item</Link></Button>
        <Button onClick={() => setIsLook(!isLook)}>
          <span className={"text-xl font-bold text-center " + (isLook ? "bg-zinc-800" : "")}>Create look</span>
          <span className="absolute -top-2 -right-2 text-sm bg-betacolor/10 px-2 rounded-sm text-betacolor">beta</span>
        </Button>
      </div>
      <div className="py-4 overflow-x-scroll whitespace-nowrap scrollbar text-sm">
        {tags.map(tag => (
          <Button key={tag} size="sm" className="mx-1"><a href={`#${tag}`}>{tag}</a></Button>
        ))}
      </div>      
      <div className="px-4 lg:px-0">
        {isLook ? 
          <LookItems items={items} /> : 
          items.map(t => (t.items.length > 0 && <TagItems tag={t.tag} items={t.items} key={t.tag} />))
        }
      </div>
    </>
  )
}