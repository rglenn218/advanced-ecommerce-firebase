export interface UserName {
    firstName: string
    lastName: string
}

export interface Address {
    address1: string
    address2?: string
    city: string
    state: string
    zip: string
}

export interface UserProfile {
    uid: string
    email: string
    name: UserName
    shippingAddress: Address
    billingAddress?: Address
    favorites: string[]
    isAdmin: boolean 
    createdAt: Date
}