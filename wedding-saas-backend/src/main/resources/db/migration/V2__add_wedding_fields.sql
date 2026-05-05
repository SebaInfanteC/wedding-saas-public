-- Agrega campos que el frontend consume directamente como columnas
-- city: ciudad del evento (ej. "Santiago, CL")
-- message: mensaje de bienvenida de los novios
-- dress_code: indicación de vestimenta

ALTER TABLE wedding_sites
  ADD COLUMN city       VARCHAR(120)   NULL AFTER timezone,
  ADD COLUMN message    TEXT           NULL AFTER city,
  ADD COLUMN dress_code VARCHAR(255)   NULL AFTER message;
