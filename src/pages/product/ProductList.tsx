import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import {
  deleteProduct,
  fetchProducts,
  type Product,
} from "@/store/product/productSlice";

import ConfirmModal from "@/components/common/ConfirmModal";
import Pagination from "@/components/common/Pagination";
import SearchInput from "@/components/common/SearchInput";
import SelectFilter from "@/components/common/SelectFilter";
import DataTable from "@/components/common/DataTable";

function ProductList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const products = useAppSelector(
    (state) => state.products.items
  );

  const loading = useAppSelector(
    (state) => state.products.loading
  );

  const error = useAppSelector(
    (state) => state.products.error
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [status, setStatus] =
    useState<"All" | Product["status"]>("All");

  const [currentPage, setCurrentPage] = useState(1);

  const [deleteId, setDeleteId] =
    useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = [
    ...new Set(
      products.map((product) => product.category)
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "All" ||
      product.category === category;

    const matchesStatus =
      status === "All" ||
      product.status === status;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    );
  });

  const productsPerPage = 5;

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, status]);

  const handleRetry = () => {
    dispatch(fetchProducts());
  };

  if (loading) {
    return (
      <section className="section-wrap">
        <h2>Products</h2>
        <p>Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-wrap">
        <h2>Products</h2>

        <div className="error-state">
          <h3>Something went wrong</h3>

          <p>{error}</p>

          <button
            type="button"
            onClick={handleRetry}
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section-wrap">
      <div className="section-wrap-header">
        <h2>Products</h2>

        <div>
          <SelectFilter
            value={category}
            onChange={setCategory}
            options={[
              {
                label: "All Categories",
                value: "All",
              },
              ...categories.map((category) => ({
                label: category,
                value: category,
              })),
            ]}
          />

          {" "}

          <SelectFilter
            value={status}
            onChange={(value) =>
              setStatus(
                value as "All" | Product["status"]
              )
            }
            options={[
              {
                label: "All Status",
                value: "All",
              },
              {
                label: "Active",
                value: "Active",
              },
              {
                label: "Inactive",
                value: "Inactive",
              },
            ]}
          />

          {" "}

          <SearchInput
            value={search}
            placeholder="Search products..."
            onChange={setSearch}
          />

          {" "}

          <button
            type="button"
            onClick={() => navigate("/products/add")}
          >
            Add Product
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <h3>No products found</h3>

          <p>
            There are no products matching your current
            search or filters.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setStatus("All");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <DataTable>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>₹{product.price}</td>

                  <td>{product.stock}</td>

                  <td>{product.status}</td>

                  <td>
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() =>
                        navigate(
                          `/products/edit/${product.id}`
                        )
                      }
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#f2f3a2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        height="24"
                        width="24"
                      >
                        <path
                          d="M7 7H6a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                          strokeWidth="2"
                        />

                        <path
                          d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97L9 12v3h3l8.385 -8.415z"
                          strokeWidth="2"
                        />

                        <path
                          d="m16 5 3 3"
                          strokeWidth="2"
                        />
                      </svg>
                    </button>

                    {" "}

                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() =>
                        setDeleteId(product.id)
                      }
                    >
                      <svg
                        viewBox="0 0 30 30"
                        width="30px"
                        height="30px"
                      >
                        <path
                          d="M 14.984375 2.4863281 A 1.0001 1.0001 0 0 0 14 3.5 L 14 4 L 8.5 4 A 1.0001 1.0001 0 0 0 7.4863281 5 L 6 5 A 1.0001 1.0001 0 1 0 6 7 L 24 7 A 1.0001 1.0001 0 1 0 24 5 L 22.513672 5 A 1.0001 1.0001 0 0 0 21.5 4 L 16 4 L 16 3.5 A 1.0001 1.0001 0 0 0 14.984375 2.4863281 z M 6 9 L 7.7929688 24.234375 C 7.9109687 25.241375 8.7633438 26 9.7773438 26 L 20.222656 26 C 21.236656 26 22.088031 25.241375 22.207031 24.234375 L 24 9 L 6 9 z"
                          fill="#bd2d2d"
                        />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </DataTable>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        message="Are you sure you want to delete this product?"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId !== null) {
            dispatch(deleteProduct(deleteId));
            setDeleteId(null);
          }
        }}
      />
    </section>
  );
}

export default ProductList;