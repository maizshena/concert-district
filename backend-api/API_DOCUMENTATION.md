# Concert District — API Documentation

Base URL: `http://localhost:5000/api/v1`

Semua response mengikuti format:
```json
{ "status": "success | error", "message": "...", "data": "..." }
```

Header untuk endpoint yang butuh login:

---

## Health Check

`GET /health` — publik, cek server hidup.

---

## Auth

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| POST | /auth/register | tidak | `{ name, email, password }` |
| POST | /auth/verify-otp | tidak | `{ email, code }` |
| POST | /auth/resend-otp | tidak | `{ email }` |
| POST | /auth/login | tidak | `{ email, password }` |
| GET | /auth/me | ya (semua role) | - |

Login response `data`: `{ token, user: { id, name, role } }`

---

## Venue

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| GET | /venues | tidak | - |
| GET | /venues/:id | tidak | - |
| POST | /venues | ADMIN | `{ name, location, capacity, rental_price_per_day, image_url }` |
| PATCH | /venues/:id | ADMIN | field yang ingin diubah |
| DELETE | /venues/:id | ADMIN | - |

---

## Artist

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| GET | /artists | tidak | - |
| GET | /artists/:id | tidak | - |
| POST | /artists | ADMIN | `{ name, bio, photo_url }` |
| PATCH | /artists/:id | ADMIN | field yang ingin diubah |
| DELETE | /artists/:id | ADMIN | - |

---

## Event

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| GET | /events?is_closed=&page=&limit= | tidak | - |
| GET | /events/:id | tidak | - |
| POST | /events | ADMIN | `{ venue_id, title, slug, description, start_date, end_date, banner_url, artist_ids: [] }` |
| PATCH | /events/:id | ADMIN | field yang ingin diubah, termasuk `artist_ids` |
| DELETE | /events/:id | ADMIN | - |

List response `data`: `{ events: [], total, page, limit }`

---

## Ticket Category

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| GET | /ticket-categories?event_id= | tidak | - |
| GET | /ticket-categories/:id | tidak | - |
| POST | /ticket-categories | ADMIN | `{ event_id, category_name, price, quota }` |
| PATCH | /ticket-categories/:id | ADMIN | field yang ingin diubah |
| DELETE | /ticket-categories/:id | ADMIN | ditolak kalau `sold > 0` |

---

## Order

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| GET | /orders?status=&page=&limit= | ADMIN | - |
| GET | /orders/:id | ADMIN | - |
| POST | /orders | semua role | `{ items: [{ ticket_category_id, quantity }] }` |
| PATCH | /orders/:id/cancel | pemilik order | - |
| POST | /orders/:id/pay | pemilik order | - |

List response `data`: `{ orders: [], total, page, limit }`

---

## Ticket

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| POST | /tickets/validate | ADMIN | `{ ticket_code }` |

Response `400` menyertakan `data: { used_at }` kalau tiket sudah dipakai.

---

## Upload

| Method | Endpoint | Auth | Body |
|---|---|---|---|
| POST | /uploads | ADMIN | form-data, field `image` |

Response `data`: `{ url }`