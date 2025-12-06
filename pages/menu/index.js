import MenuPage from '@/components/templates/MenuPage'
import React from 'react'

const Menu = ({ data }) => {
  return (
    <div>
      <MenuPage data={data} />
    </div>
  )
}

export async function getStaticProps () {
  const res = await fetch('http://localhost:4000/data')
  const data = await res.json()
  return {
    props: { data },
    revalidate: 10 //second
  }
}
export default Menu
