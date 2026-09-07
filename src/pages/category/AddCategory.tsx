import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../hooks/redux";
import { addCategory, type Category } from "../../store/category/categorySlice";

function AddCategory() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] =
    useState<Category["status"]>("Active");

  return (
    <section className="addEditForm">
      <h2>Add Category</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();

          const category: Category = {
            id: Date.now(),
            name,
            description,
            status,
          };

          dispatch(addCategory(category));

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
            onChange={(e) => setDescription(e.target.value)}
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
          <button type="submit">Add Category</button>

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

export default AddCategory;