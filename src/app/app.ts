import { Component, computed, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

interface Photo {
  id: number;
  title: string;
  url: string;
  likes: number;
}

const STORAGE_KEY = 'interactive-gallery-photos';

const DEFAULT_PHOTOS: Photo[] = [
  {
    id: 1,
    title: 'Spiderman',
    url: 'https://image.api.playstation.com/vulcan/ap/rnd/202009/3021/B2aUYFC0qUAkNnjbTHRyhrg3.png',
    likes: 12,
  },
  {
    id: 2,
    title: 'Zoro',
    url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLs0SC1DXplorZ5MdUhXnbYHEXWTTarJCf2w&s',
    likes: 8,
  },
  {
    id: 3,
    title: 'Goku',
    url: 'https://sm.ign.com/ign_latam/screenshot/default/img-20200923-224412-01_rdac.jpg',
    likes: 15,
  },
];

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected newPhotoTitle = '';
  protected newPhotoUrl = '';
  protected readonly photos = signal<Photo[]>(this.loadPhotos());
  protected readonly totalLikes = computed(() =>
    this.photos().reduce((total, photo) => total + photo.likes, 0),
  );

  protected addPhoto(form: NgForm): void {
    if (form.invalid) {
      return;
    }

    const title = this.newPhotoTitle.trim();
    const url = this.newPhotoUrl.trim();

    if (!title || !url) {
      return;
    }

    const nextPhoto: Photo = {
      id: Date.now(),
      title,
      url,
      likes: 0,
    };

    this.updatePhotos([nextPhoto, ...this.photos()]);
    form.resetForm();
  }

  protected likePhoto(photoId: number): void {
    this.updatePhotos(
      this.photos().map((photo) =>
        photo.id === photoId ? { ...photo, likes: photo.likes + 1 } : photo,
      ),
    );
  }

  protected deletePhoto(photoId: number): void {
    this.updatePhotos(this.photos().filter((photo) => photo.id !== photoId));
  }

  private updatePhotos(photos: Photo[]): void {
    this.photos.set(photos);
    this.savePhotos(photos);
  }

  private loadPhotos(): Photo[] {
    if (typeof sessionStorage === 'undefined') {
      return DEFAULT_PHOTOS;
    }

    const storedPhotos = sessionStorage.getItem(STORAGE_KEY);

    if (!storedPhotos) {
      return DEFAULT_PHOTOS;
    }

    try {
      const parsedPhotos = JSON.parse(storedPhotos) as Photo[];
      return Array.isArray(parsedPhotos) ? parsedPhotos : DEFAULT_PHOTOS;
    } catch {
      return DEFAULT_PHOTOS;
    }
  }

  private savePhotos(photos: Photo[]): void {
    if (typeof sessionStorage === 'undefined') {
      return;
    }

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
  }
}
