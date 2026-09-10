import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  useAppDispatch,
  useAppSelector,
} from "@/hooks/redux";

import {
  deleteCategory,
  fetchCategories,
} from "@/store/category/categorySlice";

import ConfirmModal from "@/components/common/ConfirmModal";

function CategoryList() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const categories = useAppSelector(
    (state) => state.categories.items
  );

  const loading = useAppSelector(
    (state) => state.categories.loading
  );

  const error = useAppSelector(
    (state) => state.categories.error
  );

  const [deleteId, setDeleteId] =
    useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchCategories());
  };

  if (loading) {
    return (
      <section className="section-wrap">
        <h2>Categories</h2>
        <p>Loading categories...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section-wrap">
        <h2>Categories</h2>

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
        <h2>Categories</h2>

        <button
          type="button"
          onClick={() =>
            navigate("/categories/add")
          }
        >
          Add Category
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="empty-state">
          <h3>No categories found</h3>

          <p>
            There are currently no categories
            available.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/categories/add")
            }
          >
            Add Category
          </button>
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th align="center">Status</th>
              <th align="center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>

                <td>{category.name}</td>

                <td>{category.description}</td>

                <td align="center">
                  {category.status}
                </td>

                <td align="center">
                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() =>
                      navigate(
                        `/categories/edit/${category.id}`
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

                  <button
                    type="button"
                    className="btn-icon"
                    onClick={() =>
                      setDeleteId(category.id)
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
        </table>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        message="Are you sure you want to delete this category?"
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId !== null) {
            dispatch(deleteCategory(deleteId));
            setDeleteId(null);
          }
        }}
      />
    </section>
  );
}

export default CategoryList;