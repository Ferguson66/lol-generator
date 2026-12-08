import React from 'react'
import './MainTemplate.css'

type MainTemplateProps = {
  title: React.ReactNode
  action: React.ReactNode
  children: React.ReactNode
}

export default function MainTemplate({ title, action, children }: MainTemplateProps) {
  return (
    <div className="main-template">
      <header>{title}</header>
      <section className="main-template__action">{action}</section>
      <section className="main-template__content">{children}</section>
    </div>
  )
}
