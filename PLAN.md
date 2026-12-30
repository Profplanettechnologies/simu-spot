# Plan: wishlist and reviews
## Routes and components
- /wishlist: WishlistPage, useWishlist
- /products/:id: SaveButton, ReviewsSection
## Contract (merged first)
- type Review = { id, productId, author, stars, text, date }
- GET /api/products/:id/reviews: Review[], newest first
## Rules
- One issue, one branch, one small pull request
- Review my own pull request the next session,
  on the preview, with the checklist
