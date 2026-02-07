$outDir = "C:\Users\yanie\Desktop\camera-selector\images"
$imgs = @{
    'red-v-raptor' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/0f8a9222-0cfc-47d5-b4f5-3bc32ebcb61c.webp'
    'sony-venice' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/8c984849-288e-4d3c-bba4-4533eeb2c456.webp'
    'imax-film-camera' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/5a678a0c-23b7-46e8-871e-8b96ee283dfc.webp'
    'arri-alexa-35' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/8e81e3e7-6bd9-4641-8376-b75483470641.webp'
    'arriflex-16sr' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/b8137ef3-d8a2-4bf8-b563-440eaa87af9d.webp'
    'panavision-dxl2' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/1aa42cd0-c9b7-4b14-a2f8-1de2d62fc03b.webp'
    'lensbaby' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/07c84b99-b5a0-4f19-9841-798de22cc57a.webp'
    'hawk-v-lite' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/a31b0e2d-1728-47f0-aa27-807dafb6e4ac.webp'
    'laowa-macro' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/40521216-0bd8-4730-a4f0-c137e37fa29c.webp'
    'canon-k35' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/f6771f8e-489b-4e47-8a8f-85fa733c567f.webp'
    'panavision-c-series' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/e01c0a0e-1309-4aca-8d4a-ab66b2ebe4bb.webp'
    'arri-signature-prime' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/0a69bed1-6f50-48d2-8f64-d3690fa126a2.webp'
    'cooke-s4' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/a9fbbf10-50f7-4db9-894a-491409bc3528.webp'
    'petzval' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/2ff0c7ae-2366-40cb-be0e-9a0a109972e1.webp'
    'helios' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/c79cbb89-46e7-4bda-810b-1adf05a00389.webp'
    'jdc-xtal-xpress' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/0d68711a-6379-4be2-9dc0-f9bcae7b59d5.webp'
    'zeiss-ultra-prime' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/dcc886de-f83b-4f9f-8c5f-19f6563aeaf5.webp'
    'aperture-f1.4' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/e92bf365-50af-453b-abce-db135883d940.webp'
    'aperture-f4' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/864125a8-1ce4-408d-a61f-fc0d5f973f91.webp'
    'aperture-f11' = 'https://cdn.higgsfield.ai/cinematic_studio_image_settings/b230da45-49b8-4d86-83fc-b8e07a629e48.webp'
}
foreach ($k in $imgs.Keys) {
    Write-Host "Downloading $k..."
    Invoke-WebRequest -Uri $imgs[$k] -OutFile "$outDir\$k.webp"
}
Write-Host "All done! Downloaded $($imgs.Count) images."
