// Defines the structure of a product returned by the FakeStore API
export interface Product {
    id: string
    name: string
    category: string
    price: number
    description: string
    notes: string[]
    image: string
    graphic: string
    burnTime: string
    weight: string
}

// Extends the Product interface with a quantity field for items stored
// in the shopping cart
export interface CartItem extends Product {
    quantity: number
}