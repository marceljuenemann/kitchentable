-- Admins can take a photo off a profile (one that breaks the photo guideline), and then delete its
-- files. The vetting box uses it for now. See "Admins" in docs/database.md and docs/photos.md.

-- Drops a photo from a profile's list, whatever the profile's status. Never its last photo: a
-- profile needs one, and an applicant can't add another until they're approved.
create or replace function public.admin_remove_photo(p_id uuid, p_photo_id uuid)
returns void
language plpgsql
volatile
security definer
set search_path = public
as $$
begin
  perform public.require_admin();
  update public.profiles
  set photos = array_remove(photos, p_photo_id)
  where id = p_id
    and p_photo_id = any (photos)
    and cardinality(photos) > 1;
  if not found then
    raise exception 'There is no profile with this photo, or it is their only photo.';
  end if;
end;
$$;

revoke execute on function public.admin_remove_photo(uuid, uuid) from public, anon, authenticated;
grant execute on function public.admin_remove_photo(uuid, uuid) to authenticated;

-- Whether a file in the `photos` bucket is a photo some profile lists.
create or replace function public.is_listed_photo(p_name text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id::text = (storage.foldername(p_name))[1]
      and (storage.foldername(p_name))[2] = any (p.photos::text[])
  );
$$;

revoke execute on function public.is_listed_photo(text) from public, anon, authenticated;
-- For the storage policy below, which runs as the caller.
grant execute on function public.is_listed_photo(text) to authenticated;

-- Admins can delete files that no profile lists: a photo taken off with admin_remove_photo(), or
-- one uploaded but never submitted. Never a photo a profile shows.
create policy "photos_delete_admin" on storage.objects
  for delete to authenticated using (
    bucket_id = 'photos'
    and (select public.is_admin())
    and not public.is_listed_photo(name)
  );
