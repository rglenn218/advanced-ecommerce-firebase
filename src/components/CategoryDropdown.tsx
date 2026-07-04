import { Form } from 'react-bootstrap'
import { capitalizeWords } from '../utils/formatters'

// Defines the props the CategoryDropdown component expects from its parent
interface CategoryDropdownProps {
    categories: string[]
    selectedCategory: string
    onCategoryChange: (category: string) => void
}

function CategoryDropdown({
    categories,
    selectedCategory,
    onCategoryChange,
}: CategoryDropdownProps) {
    // Renders a dropdown of product categories and notifies the
    // parent component when the selected category changes
    return (
        <Form.Select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className='mb-4'
        >
            <option value="all">All Categories</option>

            {categories.map((category) => (
                <option
                    key={category}
                    value={category}
                >
                    {capitalizeWords(category)}
                </option>
            ))}
        </Form.Select>
    )
}

export default CategoryDropdown