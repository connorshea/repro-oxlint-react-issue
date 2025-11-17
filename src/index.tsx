import { useMemo } from 'react';

interface Props {
  file: File;
  showSize?: boolean;
}

export const FileSize = ({ file, showSize = true }: Props) => {
  const fileSizeInMB = useMemo(
    () => (showSize ? (file.size / (1024 * 1024)).toFixed(2) : undefined),
    [showSize, file.size], // Fails on oxlint v1.29, does not fail on eslint or oxlint v1.28
  );

  return <p>{fileSizeInMB} MB</p>;
};
