/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @typedef {Object} MenuItem
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {number} price
 * @property {'small_plates' | 'main_courses' | 'desserts' | 'drinks'} category
 * @property {string} image
 * @property {number} [spicyLevel] - 0 (none) to 3 (very spicy)
 * @property {boolean} [isVegetarian]
 * @property {boolean} [isGlutenFree]
 * @property {string[]} [allergens]
 * @property {boolean} [chefSpecial]
 */

/**
 * @typedef {Object} CartItem
 * @property {string} id
 * @property {MenuItem} menuItem
 * @property {number} quantity
 * @property {string} [specialNotes]
 */

/**
 * @typedef {Object} Reservation
 * @property {string} id
 * @property {string} fullName
 * @property {string} phoneNumber
 * @property {number} guests
 * @property {string} date
 * @property {string} time
 * @property {string} seatingPreference
 * @property {string} [specialRequests]
 * @property {string} createdAt
 * @property {'confirmed' | 'cancelled'} status
 */