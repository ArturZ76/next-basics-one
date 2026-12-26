import React from 'react';

export default function ProductDetailsLayout({ children }: { children: React.ReactNode }) {


    return (
        <div className="bg-emerald-300 p-1 w-full text-center">
            <h2>Featured products</h2>
            {children}
        </div>
    )
}
