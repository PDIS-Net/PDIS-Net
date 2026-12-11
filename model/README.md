# model/

Weights (`best.pth`, Git LFS) + the `test_metrics.json` they scored, one folder per run and version:
`model/<run_id>/<version>/`. Same `<run_id>` as `notebooks/` and `results/`.
Old models (before the 3x3 grid restart) are in `.archive/model/`.

Regenerate this table: `python model/build_index.py`. Sorted by mIoU, best first.
All scores are per-image IoU at threshold 0.5 on the same 301 test photos (v2-clean-stage1: its 290 clean ones).
The v4 notebooks store a different (dataset-level) score, so their rows use the per-image re-score saved as
`per_image_t05`.

| run | version | foreground IoU | mIoU | background IoU | dice | mPA |
|---|---|---|---|---|---|---|
| 02-segformer-mitb3-imagenet | v4-final-s456 | 0.6929 | 0.8327 | 0.9725 | 0.7847 | 0.9148 |
| 02-segformer-mitb3-imagenet | v4-final | 0.6926 | 0.8320 | 0.9715 | 0.7839 | 0.9138 |
| 02-segformer-mitb3-imagenet | v4-final-s123 | 0.6924 | 0.8319 | 0.9715 | 0.7830 | 0.9131 |
| 02-segformer-mitb3-imagenet | v1-80ep-poly | 0.6828 | 0.8258 | 0.9687 | 0.7798 | 0.9124 |
| 02-segformer-mitb3-imagenet | v1 | 0.6746 | 0.8210 | 0.9675 | 0.7720 | 0.8975 |
| 02-segformer-mitb3-imagenet | v3 | 0.6670 | 0.8177 | 0.9683 | 0.7620 | 0.9095 |
| 02-segformer-mitb3-imagenet | v2-curriculum-sw20-s42 | 0.6653 | 0.8169 | 0.9686 | 0.7611 | 0.8974 |
| 02-segformer-mitb3-imagenet | v1-s456 | 0.6646 | 0.8166 | 0.9686 | 0.7623 | nan |
| 02-segformer-mitb3-imagenet | v2-clean-stage1 | 0.6540 | 0.8162 | 0.9785 | 0.7524 | 0.9086 |
| 04-segformer-mitb3-aerial | v1 | 0.6595 | 0.8140 | 0.9685 | 0.7588 | 0.9022 |
| 13-deeplabv3plus-mitb3-imagenet | v2 | 0.6495 | 0.8092 | 0.9688 | 0.7470 | 0.8908 |
| 07-segformer-mitb5-imagenet | v1 | 0.6501 | 0.8087 | 0.9673 | 0.7483 | 0.8886 |
| 05-segformer-mitb3-ade | v1 | 0.6499 | 0.8077 | 0.9654 | 0.7469 | 0.9006 |
| 02-segformer-mitb3-imagenet | v1-s123 | 0.6434 | 0.8050 | 0.9665 | 0.7440 | nan |
| 02-segformer-mitb3-imagenet | v2-curriculum-sw20-s43 | 0.6428 | 0.8048 | 0.9668 | 0.7401 | 0.8853 |
| 02-segformer-mitb3-imagenet | v1-80ep | 0.6367 | 0.8005 | 0.9643 | 0.7354 | 0.9082 |
| 03-unet-mitb3-imagenet | v1 | 0.6128 | 0.7918 | 0.9709 | 0.7125 | 0.8666 |
| 17-deeplab-resnet101-imagenet | v1 | 0.6002 | 0.7816 | 0.9631 | 0.6999 | 0.8581 |
| 02-segformer-mitb3-imagenet | v4 | 0.6011 | 0.7810 | 0.9609 | 0.6988 | 0.9069 |
| 06-segformer-mitb3-drone | v1 | 0.6001 | 0.7809 | 0.9617 | 0.6996 | 0.8822 |
| 10-segformer-resnet34-imagenet | v1 | 0.5969 | 0.7801 | 0.9632 | 0.6950 | 0.8741 |
| 14-deeplabv3plus-resnet34-imagenet | v2 | 0.5999 | 0.7753 | 0.9506 | 0.7016 | 0.8824 |
| 09-unet-resnet34-imagenet | v1 | 0.5694 | 0.7677 | 0.9661 | 0.6681 | 0.8705 |
| 12-segformer-mitb0-imagenet | v2 | 0.5521 | 0.7552 | 0.9583 | 0.6509 | 0.8725 |
| 16-deeplab-resnet50-imagenet-v1 | v1 | 0.5482 | 0.7533 | 0.9584 | 0.6470 | 0.8670 |
| 11-segformer-resnet34-raw | v2 | 0.3779 | 0.6535 | 0.9292 | 0.4580 | 0.8274 |
| 08-unet-resnet34-raw | v1 | 0.3464 | 0.6494 | 0.9524 | 0.4427 | 0.8346 |
| 15-deeplabv3plus-resnet34-raw | v2 | 0.2727 | 0.5867 | 0.9007 | 0.3562 | 0.8237 |
| 01-segformer-mitb3-raw | v1 | 0.1404 | 0.4725 | 0.8046 | 0.1841 | 0.6958 |
