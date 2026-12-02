-- Hapus primary key gabungan yang lama
ALTER TABLE "Order"
DROP CONSTRAINT "Order_pkey";

-- Tambahkan kolom ID
ALTER TABLE "Order"
ADD COLUMN "id" UUID;

-- Isi UUID untuk 3 data yang sudah ada
UPDATE "Order"
SET "id" = gen_random_uuid()
WHERE "id" IS NULL;

-- Jadikan ID wajib diisi
ALTER TABLE "Order"
ALTER COLUMN "id" SET NOT NULL;

-- Jadikan ID sebagai primary key baru
ALTER TABLE "Order"
ADD CONSTRAINT "Order_pkey" PRIMARY KEY ("id");