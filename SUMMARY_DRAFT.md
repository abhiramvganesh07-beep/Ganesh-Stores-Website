# Ganesh Stores Website: Web Design Final Project

**Name:** [Your name]  |  **Roll No:** [Roll No]
**Live Website:** [GitHub Pages link]
**GitHub Repository:** [Repository link]

## About Ganesh Stores
Ganesh Stores is a family-run food business that started in 1972 in Guruvayur, Kerala, with just one product: coffee powder. Over the years the shop added more of what customers asked for, and today it is run by the second generation of the family. It has two shops, the original one in Guruvayur (Inner Ring Rd, West Nada) and a branch in Thrissur (Top Towers, Shornur Rd, Naikkanal), which also offers home delivery. Everything is made fresh in their own factory, and their promise is "Quality served, no preservatives." They are known for Mysorepak and other sweets like rava laddu and wheat halwa, snacks such as murukku, banana chips and dehydrated bitter gourd, Kalan, and freshly milled sambar powder. The shop's old website is no longer active, so I built a new one.

## Website Goals
- Take courier orders from customers across India and abroad.
- Reduce the load at the shop counter by letting customers send a list of what they want online.
- Attract new customers and build the shop's online presence.
- Show the products and customer testimonials, and make contact details and both branches easy to find.

## Target Audience
Families and loyal customers in Guruvayur and Thrissur, people from Kerala living in other states or countries who miss the taste of home, and new customers looking for traditional food without preservatives.

## Features
- Four linked pages: Home, About Us, Products and Contact, with the same menu and style on every page.
- Products grouped into Sweets, Snacks & Dishes and Spice Powders, with filter buttons.
- "Add to Cart" buttons and an order list where items can be increased, decreased or removed.
- An order/inquiry form that checks for empty fields. The list carries over from the Products page, and the request opens as a WhatsApp message to the shop.
- Both branch addresses, phone number, a WhatsApp button on every page, and space for customer testimonials.
- Mobile-friendly layout with a menu button for small screens.
- No prices are shown, as requested by the business.

## Design Preferences
I used a warm maroon and cream palette with turmeric-gold and banana-leaf green details to give a traditional South Indian feel. The gold-and-maroon border under the header is inspired by the edge of a Kerala kasavu saree, and the Ganesha logo sits in the header. I kept the layout clean and simple so the site is easy to browse, and used real photos of the products and the original shop. A bright teal colour is used only for "Add to Cart" and order buttons, so the action buttons stand out from the maroon.

## Tools and Key Decisions
- **HTML5** with semantic tags (header, nav, section, footer), **CSS3** with colour variables, Flexbox, Grid and media queries for mobile, and **JavaScript** with arrays, objects, functions, DOM manipulation and event listeners.
- The products are stored in an array of objects, and the product cards are created from it with JavaScript, so adding a new product only needs one new line.
- The cart is an array saved in localStorage so it is not lost when moving between pages.
- The shop has no online payment system, so the form sends the order as a WhatsApp message that the shop can confirm by hand. This keeps the shop in control of availability and courier charges.
- Hosted for free on GitHub Pages.
