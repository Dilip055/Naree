import React from 'react'

const AddCategory = () => {
  return (
    <div>
        <form action="">
            <div className="form-group">
                <label htmlFor="categoryName">Category Name</label>
                <input type="text" className="form-control" id="categoryName" placeholder="Category Name" />
            </div>
            <div className="form-group">
                <label htmlFor="categoryDescription">Category Description</label>
                <input type="text" className="form-control" id="categoryDescription" placeholder="Category Description" />
            </div>
        </form>
    </div>
  )
}

export default AddCategory