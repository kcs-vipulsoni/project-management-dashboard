import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { updateCategory, type Category } from "../../store/category/categorySlice";

function EditCategory() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const category = useAppSelector((state) =>
    state.categories.items.find(
      (category) => category.id === Number(id)
    )
  );

  const [name, setName] = useState(
    category?.name || ""
  );

  const [description, setDescription] = useState(
    category?.description || ""
  );

  const [status, setStatus] =
    useState<Category["status"]>(
      category?.status || "Active"
    );

  if (!category) {
    return <h2>Category not found</h2>;
  }

  return (
    <section className="addEditForm">
      <h2>Edit Category</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          const updatedCategory: Category = {
            id: category.id,
            name,
            description,
            status,
          };

          dispatch(updateCategory(updatedCategory));

          navigate("/categories");
        }}
      >
        <div>
          <label>Category Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Description</label>

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label>Status</label>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as Category["status"]
              )
            }
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="form-buttons">
          <button type="submit">
            Update Category
          </button>

          <button
            type="button"
            onClick={() => navigate("/categories")}
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditCategory;