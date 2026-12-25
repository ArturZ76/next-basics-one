import { notFound } from "next/navigation";

export default async function ProductReview(
    { params }: { params: Promise<{ productId: string, reviewId: string }> }
) {

    const {productId, reviewId} = await params;
    if(parseInt(reviewId) > 1000){
        notFound()
    }
    return (
        <div>
            <h2>Product ID: {productId}</h2>
            <p>Review id: {reviewId}</p>
        </div>
    )
}
