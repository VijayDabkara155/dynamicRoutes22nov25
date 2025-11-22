import React from 'react'

export default async function page({ params:params}) {
  const { cityname,business_categories } = await params;
  return (
    <h1>{business_categories} in {cityname}</h1>
  )
}
