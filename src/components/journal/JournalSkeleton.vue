<template>
  <div class="custom-skeleton grid grid-cols-12 bg-white my-4 px-8 py-4">
    <div class="col-span-8 space-y-4">
      <div class="flex gap-4 justify-between">
        <Skeleton width="75%" height="1.6rem" />
        <div class="flex gap-x-2 mr-2">
          <Skeleton shape="circle" size="1rem" />
          <Skeleton shape="circle" size="1rem" />
          <Skeleton shape="circle" size="1rem" />
        </div>
      </div>
      <Skeleton width="20%" />
      <Skeleton width="50%" />
      <Skeleton class="!mt-8" width="90%" height="2.5rem" />
      <Skeleton class="!mt-8" width="65%" height="2rem" />
    </div>
    <div class="col-span-4 border-l-2 pl-5 space-y-3">
      <Skeleton width="35%" />
      <Skeleton width="40%" />
      <Skeleton width="35%" />
      <Skeleton width="50%" />
      <Skeleton width="65%" />
    </div>
  </div>
</template>

