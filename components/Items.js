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
        <Link href="/items/add">
          <Button>
            <span className="text-xl font-bold text-center">Add item</span>
          </Button>
        </Link>
        <Button onClick={() => setIsLook(!isLook)} tint={isLook && "#0c4f5d"} variant={isLook && "filled"}>
          <span className="text-xl font-bold text-center">Create look</span>
          <span className="absolute -top-2 -right-2 text-sm bg-betacolor/10 px-2 rounded-sm text-betacolor">beta</span>
        </Button>
      </div>
      <div className="py-4 overflow-x-scroll whitespace-nowrap scrollbar text-sm">
        {tags.map(tag => (
          <a href={`#${tag}`} key={tag}><Button size="sm" className="mx-1">{tag}</Button></a>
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