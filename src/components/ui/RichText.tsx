import React from 'react'

/**
 * Renders Payload's Lexical rich text content.
 * Safe recursive renderer — no dangerouslySetInnerHTML.
 */

interface RichTextProps {
  content: any
  className?: string
}

function renderNode(node: any, index: number): React.ReactNode {
  if (!node) return null

  switch (node.type) {
    case 'root':
      return (
        <React.Fragment key={index}>
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </React.Fragment>
      )

    case 'paragraph':
      return (
        <p key={index}>
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </p>
      )

    case 'heading': {
      const tag = (node.tag || 'h2') as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
      return React.createElement(
        tag,
        { key: index },
        node.children?.map((child: any, i: number) => renderNode(child, i)),
      )
    }

    case 'list': {
      const ListTag = node.listType === 'number' ? 'ol' : 'ul'
      return (
        <ListTag key={index}>
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </ListTag>
      )
    }

    case 'listitem':
      return (
        <li key={index}>
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </li>
      )

    case 'quote':
      return (
        <blockquote key={index}>
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </blockquote>
      )

    case 'link':
      return (
        <a
          key={index}
          href={node.fields?.url || node.url || '#'}
          target={node.fields?.newTab ? '_blank' : undefined}
          rel={node.fields?.newTab ? 'noopener noreferrer' : undefined}
        >
          {node.children?.map((child: any, i: number) => renderNode(child, i))}
        </a>
      )

    case 'text': {
      let content: React.ReactNode = node.text

      if (node.format) {
        if (node.format & 1) content = <strong key="b">{content}</strong>
        if (node.format & 2) content = <em key="em">{content}</em>
        if (node.format & 8) content = <u key="u">{content}</u>
        if (node.format & 4) content = <s key="s">{content}</s>
        if (node.format & 16) content = <sub key="sub">{content}</sub>
        if (node.format & 32) content = <sup key="sup">{content}</sup>
        if (node.format & 64) content = <code key="code">{content}</code>
      }

      return <React.Fragment key={index}>{content}</React.Fragment>
    }

    case 'horizontalrule':
      return <hr key={index} />

    case 'linebreak':
      return <br key={index} />

    default:
      if (node.children?.length) {
        return (
          <React.Fragment key={index}>
            {node.children.map((child: any, i: number) => renderNode(child, i))}
          </React.Fragment>
        )
      }
      return null
  }
}

export function RichText({ content, className }: RichTextProps) {
  if (!content) return null
  const root = content?.root || content

  return (
    <div className={`prose prose-sm sm:prose-base max-w-none prose-portfolio ${className || ''}`}>
      {renderNode(root, 0)}
    </div>
  )
}
