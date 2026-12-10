---
name: Complete offline booth operation
description: The booth must be usable where there is no internet.
---

Users will use the booth in complete offline mode.
Guests should scan a QR code displayed on the client's laptop and use their
own phone's internet to retrieve the photo.
The user ruled out briefly connecting the laptop to a mobile hotspot; the
laptop must stay completely offline.
Guests must use mobile data only; the user also ruled out guests joining the
booth's local Wi-Fi.

Scene thumbnails can load even when the local detector cannot find the intended
person. Keep a precise fallback face target for scenes the model misses, and
test the full face-swap result for every new scene while offline.

**Why:** A newly added camp image failed offline readiness because the local
detector returned no face; a measured target resolved it without a network
dependency.

**How to apply:** Verify offline readiness and inspect a generated face swap
for every new scene. If detection is unreliable, store bounds and eye landmarks
in original-image pixels.

**Why:** The user explicitly stated that users will be using this in complete
offline mode.

**How to apply:** Treat opening and reopening the booth without internet as
part of the requirement, not just on-device face processing after online loading.
Do not describe local photo processing alone as complete offline readiness.
Clarify the photo-transfer connection before promising QR downloads: a phone's
mobile internet cannot reach a photo that exists only on an offline laptop.
