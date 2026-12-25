import React from 'react'

export default async function ProductsDetails({ params }: { params: Promise<{ productId: string }> }) {

    const productId = (await params).productId;
    return (
        <div>
            <h2>Details about product: {productId}</h2>
        </div>
    )
}
