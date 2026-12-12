-- 1. Products Table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  barcode text unique,
  name text not null,
  category text default 'General',
  price numeric(10, 2) not null default 0,
  stock integer not null default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Sales Table
create table if not exists sales (
  id uuid default gen_random_uuid() primary key,
  items jsonb not null,
  total_amount numeric(10, 2) not null,
  cash_received numeric(10, 2) not null,
  change_amount numeric(10, 2) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Enable Row Level Security (RLS)
alter table products enable row level security;
alter table sales enable row level security;

-- 4. Policies (Authenticated users only)
drop policy if exists "Allow authenticated full access on products" on products;
create policy "Allow authenticated full access on products"
on products for all
to authenticated
using (true)
with check (true);

drop policy if exists "Allow authenticated full access on sales" on sales;
create policy "Allow authenticated full access on sales"
on sales for all
to authenticated
using (true)
with check (true);

-- 5. Sample Initial Data
insert into products (barcode, name, category, price, stock) values
('4800016644801', 'Bottled Water 500ml', 'Beverages', 20.00, 50),
('4800194156011', 'Classic Potato Chips', 'Snacks', 35.00, 25),
('4806502350129', 'Iced Coffee Can 240ml', 'Beverages', 45.00, 15),
('101', 'Classic Ensaymada', 'Pastries', 65.00, 30),
('102', 'Iced Spanish Latte', 'Beverages', 120.00, 50)
on conflict (barcode) do nothing;
