// See README.md for challenge requirements.

export function findAsset(assets, assetId) {
  return assets.find((assett) => assett.id === assetId) ?? null;
}
