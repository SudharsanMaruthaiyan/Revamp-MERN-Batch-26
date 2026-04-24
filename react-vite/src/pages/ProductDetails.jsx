import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();
  const [productDetailData, setProductDetailData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      const productDetailRes = await fetch(
        `https://dummyjson.com/products/${id}`,
      );
      const result = await productDetailRes.json();
      setProductDetailData(result);
      if (result.images && result.images.length > 0) {
        setSelectedImage(result.images[0]);
      } else if (result.thumbnail) {
        setSelectedImage(result.thumbnail);
      }
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetail();
  }, [id]);

  if (loading) {
    return (
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Loading premium details...
          </p>
        </div>
      </section>
    );
  }

  if (!productDetailData || productDetailData.message) {
    return (
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Product Not Found
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            The product you're looking for doesn't exist or an error occurred.
          </p>
        </div>
      </section>
    );
  }

  const {
    title,
    description,
    price,
    rating,
    stock,
    brand,
    category,
    images,
    reviews,
    discountPercentage,
    warrantyInformation,
    shippingInformation,
    returnPolicy,
  } = productDetailData;

  const discountedPrice = (price * (1 - discountPercentage / 100)).toFixed(2);

  return (
    <>
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
        <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
            {/* Image Gallery */}
            <div className="shrink-0 max-w-md lg:max-w-lg mx-auto w-full">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-inner">
                <img
                  className="w-full h-full object-contain p-4 transition-all duration-500 hover:scale-110"
                  src={selectedImage}
                  alt={title}
                />
                {discountPercentage > 0 && (
                  <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    -{discountPercentage}% OFF
                  </span>
                )}
              </div>

              {images && images.length > 1 && (
                <div className="flex gap-4 mt-6 overflow-x-auto pb-2 scrollbar-hide">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                        selectedImage === img
                          ? "border-primary-600 ring-2 ring-primary-600/20 shadow-md scale-105"
                          : "border-transparent hover:border-gray-300 dark:hover:border-gray-600"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${title} ${idx}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 sm:mt-8 lg:mt-0">
              <div className="flex items-center gap-2 mb-2 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-900/30 w-fit px-3 py-1 rounded-full">
                <span className="capitalize">{category}</span>
                <span className="text-gray-400">•</span>
                <span className="font-semibold">{brand}</span>
              </div>

              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-4xl dark:text-white leading-tight mb-4">
                {title}
              </h1>

              <div className="mt-4 sm:items-center sm:gap-4 sm:flex border-b border-gray-200 dark:border-gray-800 pb-6 mb-6">
                <div className="flex flex-col">
                  {discountPercentage > 0 && (
                    <span className="text-lg font-medium text-gray-500 line-through dark:text-gray-500">
                      ${price.toFixed(2)}
                    </span>
                  )}
                  <p className="text-3xl font-black text-gray-900 sm:text-4xl dark:text-white flex items-baseline gap-2">
                    ${discountedPrice}
                    <span className="text-xs font-normal text-gray-500 dark:text-gray-400">
                      USD
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-4 sm:mt-0 sm:ms-auto bg-gray-50 dark:bg-gray-800/50 p-3 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${Math.round(rating) > i ? "text-yellow-400" : "text-gray-300 dark:text-gray-600"}`}
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                      </svg>
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-gray-900 dark:text-white leading-none">
                      {rating} / 5.0
                    </p>
                    <a
                      href="#reviews"
                      className="text-xs font-medium text-gray-500 underline hover:no-underline dark:text-gray-400 transition-all"
                    >
                      {reviews ? reviews.length : 0} Verified Reviews
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-4 items-center">
                <span
                  className={`px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 ${stock > 0 ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${stock > 0 ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
                  ></span>
                  {stock > 0 ? `In Stock (${stock} available)` : "Out of Stock"}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button className="flex items-center justify-center py-4 px-6 text-sm font-bold text-gray-900 focus:outline-none bg-white rounded-xl border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-white dark:border-gray-700 dark:hover:bg-gray-700 transition-all duration-200 active:scale-95 group shadow-sm">
                  <svg
                    className="w-6 h-6 me-2 text-gray-400 group-hover:text-red-500 transition-colors"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z"
                    />
                  </svg>
                  Add to wishlist
                </button>
                <button className="text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:ring-primary-300 font-bold rounded-xl text-sm px-6 py-4 dark:bg-primary-500 dark:hover:bg-primary-600 focus:outline-none dark:focus:ring-primary-800 flex items-center justify-center transition-all duration-200 active:scale-95 shadow-lg shadow-primary-600/20">
                  <svg
                    className="w-6 h-6 me-2"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
                    />
                  </svg>
                  Add to cart
                </button>
              </div>

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                    Product Description
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-gray-100 dark:border-gray-800 pt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase font-bold text-gray-400">
                      Warranty
                    </span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {warrantyInformation}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase font-bold text-gray-400">
                      Shipping
                    </span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {shippingInformation}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase font-bold text-gray-400">
                      Return Policy
                    </span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {returnPolicy}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;
