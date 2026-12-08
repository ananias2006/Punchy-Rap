const publicAsset = (relativePath: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
};

export const MEDIA_ASSETS = {
  heroVideo: publicAsset('assets/aistudio/sem_dar_zoom_134aff6a_b05001d9.mp4'),
  dogvipGroomingVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQOQGFaGKkl76ohCvDe4qmrkqSYA5c-L7XYqvWLh_4dmL3rZQ8JqaYH3r8Bqg1lYrdpyUOGUZUDRQRZwZrxraqxiXj8IjoIJRR12B8Q_78d6020f.mp4'
  ),
  dogvipBulldogPhoto: publicAsset(
    'assets/aistudio/SaveClip.App_774033793_18615897433034962_9150121671551082724_n_6e1af8ef.jpg'
  ),
  dogvipDaycareVideo: publicAsset(
    'assets/aistudio/SaveClip.App_AQMRsjbit--8GR9SehBdsa0q3leHCMzMY6mqT5Sno8AHitWl1G84s2s-O9WDIJTKVPoO0mGQ07NTJtVjyYO2SObgFWgFPO5YCR2e6jw_a4a42cd0.mp4'
  ),
  dogvipBathPhoto: publicAsset(
    'assets/aistudio/SaveClip.App_669879390_18576711439054688_7574124653577169411_n_d06797c3.jpg'
  ),
};
