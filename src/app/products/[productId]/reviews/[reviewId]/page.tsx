import { notFound, redirect } from "next/navigation";

function getRandomInt(count: number) {
    return Math.floor(Math.random() * count);
}

export default async function ProductReview(
    { params }: { params: Promise<{ productId: string, reviewId: string }> }
) {
    const random = getRandomInt(2);
    const { productId, reviewId } = await params;
    if (parseInt(reviewId) > 1000) {
        // notFound()
        redirect("/products"); //wymusza przeniesienie jeslinie znajdzie strony 
    }


    // if(random === 1 ){
    //     throw new Error("Error loading review")
    // }

    return (
        <div>
            <h2>Product ID: {productId}</h2>
            <p>Review id: {reviewId}</p>
        </div>
    )
}
