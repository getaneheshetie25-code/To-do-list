import { useState, useEffect, useRef } from "react";

// ─── LOGO (base64) ────────────────────────────────────────────────────────────
const LOGO_B64 = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAkACQAAD/4QD2RXhpZgAATU0AKgAAAAgABwEOAAIAAAALAAAAYgESAAMAAAABAAEAAAEaAAUAAAABAAAAbgEbAAUAAAABAAAAdgEoAAMAAAABAAIAAAEyAAIAAAAUAAAAfodpAAQAAAABAAAAkgAAAABTY3JlZW5zaG90AAAAAACQAAAAAQAAAJAAAAABMjAyNjowNjowOSAyMDo1NToxNgAABJADAAIAAAAUAAAAyJKGAAcAAAASAAAA3KACAAQAAAABAAAEkqADAAQAAAABAAAEhgAAAAAyMDI2OjA2OjA5IDIwOjU1OjE2AEFTQ0lJAAAAU2NyZWVuc2hvdP/tADhQaG90b3Nob3AgMy4wADhCSU0EBAAAAAAAADhCSU0EJQAAAAAAENQdjNmPALIE6YAJmOz4Qn7/4gIoSUNDX1BST0ZJTEUAAQEAAAIYYXBwbAQAAABtbnRyUkdCIFhZWiAH5gABAAEAAAAAAABhY3NwQVBQTAAAAABBUFBMAAAAAAAAAAAAAAAAAAAAAAAA9tYAAQAAAADTLWFwcGwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAApkZXNjAAAA/AAAADBjcHJ0AAABLAAAAFB3dHB0AAABfAAAABRyWFlaAAABkAAAABRnWFlaAAABpAAAABRiWFlaAAABuAAAABRyVFJDAAABzAAAACBjaGFkAAAB7AAAACxiVFJDAAABzAAAACBnVFJDAAABzAAAACBtbHVjAAAAAAAAAAEAAAAMZW5VUwAAABQAAAAcAEQAaQBzAHAAbABhAHkAIABQADNtbHVjAAAAAAAAAAEAAAAMZW5VUwAAADQAAAAcAEMAbwBwAHkAcgBpAGcAaAB0ACAAQQBwAHAAbABlACAASQBuAGMALgAsACAAMgAwADIAMlhZWiAAAAAAAAD21QABAAAAANMsWFlaIAAAAAAAAIPfAAA9v////7tYWVogAAAAAAAASr8AALE3AAAKuVhZWiAAAAAAAAAoOAAAEQsAAMi5cGFyYQAAAAAAAwAAAAJmZgAA8qcAAA1ZAAAT0AAACltzZjMyAAAAAAABDEIAAAXe///zJgAAB5MAAP2Q///7ov///aMAAAPcAADAbv/AABEIBIYEkgMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2wBDAAICAgICAgMCAgMFAwMDBQYFBQUFBggGBgYGBggKCAgICAgICgoKCgoKCgoMDAwMDAwODg4ODg8PDw8PDw8PDw//2wBDAQICAgQEBAcEBAcQCwkLEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBD/3QAEAEr/2gAMAwEAAhEDEQA/AP38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACkJwKWigBnvUZ61IfSo+9DYmhrOFGO9QnaT8xxT8Zfmq0xZTtHerTsriqVeRFkFEHWmbxnqOazLy/t7KBpZ2CBRk5NfH/xb/at8K/D4S29nILi7GflBzzXDiMwhTV5HqZTkOMx8kqMbn2g7ADJFIGLDIXivwy8U/tv/ABFuJpBpTC2ViccdB9K4/Tv2yvixYys08vlgk9APX6V5cs9oJ2sff0PCXGTpc7lb1P3w7AndmrQOEzX4VX/7dXxKJ22c3HOOv+NZcH7cPxY+2hZ2VoT3G7/GtP7fir8p2w8I8ZKSpKx+7HyZzVqIfL1r8YtO/bs+IEkw+02sZT1G7P8AOvunwP8AtJ6FrGj2Ul3xJMo+UD1rvo5l7TWyPj844Lxcfch7rPslXJHFPJHT1rym1+Jei3AC7hvNdXZ+KbG6OFcA+9dtOrFq58HXw9Whpz6G8M7utLkNx6c1RbU7UdfmHtVa51VUjWRehFZupd2Y/q85R5oR0N7OfWmOVArk28Tfb1W1sGMlyxwo6/5/CvM/iV8TdM+GmkPea3Iq3TXKW8cPdjj0B9a58XnlHDQlUb2OjB5NWxFSFGkrs9pvdUs9PQzXciooPUmvPPGHj/wpYaNc6pq91iCFS2HBBNfFvir4ieIvi7rDNNeOlqJi0a9gAfauEfwpq2oahLayXTz3ErbSSxOM+xNfmuceLNOjL2VKLk+p91lXAFWcVVqtLseha3+178NdMdofMEzL/dzXnlz/wAFDfAomdorZZB9MV5n43/Z11TS7AWGq2iBXU5cj5q+WvE/7OHgDS7aSea4mRhk4UA/1r43NvEjHu3sIr5n3GX8F0Ke9Z/cfppbf8FBPhm4G6Bx9B/9etFP2/vhg/3lP4kf41+Pr/s8eDVhZY5JXGM/dH+FUh8EPC7N8krD2wP8K83/AFzxdtqP/kv/AAT0P7H4VvvUf/k3/BP2hT/goN8MTx9kf8x/jWwn7e3wp2hjaOB9R/jX4tD4LaJuH+kzY+n/ANar4+CWkN8v2mT8h/8AEUv9dMX/AM+o/wDkv/BEFQ4V+1Uf/Jv+Af0OaZ+3J8Ir0BRqKxseQGOCP5V1ll+1h8JbwDbrFuM/7df/ABFfz0D4J6Wr4S4bHoCKkHwR0VHybe4PPJ4/wq1xpie8I/c/8xSocK9IS/8AJv8AgH9GelfHv4aatGJbPVoSp/2jXQ2nxc8FXpxBqMLf8CNfzPH4LaaF/d/aBjtnpTD8H44lJNxdj15A/wAKqPGWJWrjH7n/AJj/ANWsil8M5/8Akv8AwD+obTvHvhrU8fY7lGz7mvRbO4S4iWRDkH+Yr+Y3+xIbAj7A7x7eNxAP8q9Z8GfHXxp4EsH0zSrqQFzk5c/0rzf9cG/tRPexXhTQhLmpz08j+j8E4A6GgZI718I/st/HxPijpjWurSYvYMAgntj+tfct1cxwIzSHbgVlLiJ0pWn0PzrMMqq4Wq6NSN7dCQ9+aSqkF1HPnYc4qxvXuaqNW72JdKpCN5olyKacetRFx2FNL1SbSuS0txcgUYBqPeKYXHrUqRDVhxKg1EXWl3A9BR5ed2DU+1SsyW0lqSowxk0pIPSmAEDmpVXNWmpLQznFJWY0d8UhI9aDjJqNiKJPYcVfQcWBqJ23/d6VE7EfjVd3IBwawqVNLmM5yuZGseIbbSUxv3ye3NfHnxj+LdxoL29nbtu8856V0nxE8ULDfz2i/MQuBz7V8i+JNUlvdXleRiQCQo9q/NPELip5fh+XD6yZ+g8G5KsXWbrfCjHl1a5ur/7TG5JZuOa6PTJLJwZZLgee3ORXFecVXaOo5pb25gtYjLIwXaMknpX4VPPKrrOok+V9j9Vq5bSjS9k43R798K/BureLJze6RBII7cgCUqcZPufrX6B+GPCmleHrEWlhAsYH3semcYr5S+Bvjew0fw9DpurTIhhwAW4HXHA4r6f0rxRp+pQfu51Ga/qrwphi8Hg1QqLmSPyHijkqVXOOx0cbBR14FOBJ4B5rG/tMR/MowKS21qO5lKBdpX1r9IqNKnzSPAUHzWiaptxk1WuNLtp1KugIP0o+1I2OOtBubT0bHrXFKSbsmdaoqMbrUx4fDmkQNny1rpLWBYolRBgCudTXtORipm8gKvevE/jN+0bo/wx04JFcRzXsq/KgYZHua8bOs0w+Dp89eVkbQoSqOyPr2IbQPQVbFfKfwf8AjvpvxTs3MUipPENxXPav6Vf2x/gvaeOPBMmr2EAe+tVLcDJOOf6V/K34E8QXfhnxFZajaSkGOVdw9RkV/Sj+zn8b7X4p+DLNjKk08EagqpyeMZ/pXuZVinKDi+h8PxZlMqFd1lH3ZH1oFye1QX4PkSBSM7T/ACqytyrKCPmHqKyvEl4NP0W8usZ2ISB9BX0VaPvWPzSFeXteSX2TiLIzLbHAye9WbGxMRNxMxaZupoNlIU2udrHr2rRt1UEjJIHT0r5bHRjKXNLY+3y+c3BuG3QlaJmXcPu1VaEb+n41cDEU0yAdTXwjxVSmveR9e6cWuVLUyLjToLlhvXkVlzeEtNZiSmAfau0W4G3jFV5ZlUHcK9LA8RY/Dvlpy0PNxeS4Wu/e0ZwN34Ts5jviJU/Ssbx14vtvhb8LdZ8TXQ5VCqe5J/xr2HcJk4Ir5j/AGqPCOqfEz4P634ZsEPnSpuHHua+6wGZ4jFU3VnPU+DzjK8Nha0MPQ0TZ+WFrJ5l2kk6/PISze3Ar9L/APgn9oAm8YX+p52EFSP+Biv5+ZUvorhYbkFHU4I9q/XP/gndrV/pfii/sW3RW7Ef99GqzOUOT3ex14SFqtmf0KAkAUbj1NRlPNCqq5J6UiKUBJ619RUj8J8ZTl7/ACl9XO7GKkz61VFwuB9aX7QvofzrVRMnK5azimnkYNVvPXJ6H8aUTqe/6VMaS6krUsoQeD0pPMQdTjvVdpEB+T+lU5b2CE5BLe3WspxkjamvNFuR04Qcnua+f/j7+0fpfwd0C5l81JJyp8kFuCTgV5N8U/2yNB0G1utG8NXiXV0wKkrjj8q/GL4m/Fnxf421W5k1O9kMWSOH6da+N4h4mjgVKn9o+94M4KrY9+1rLlW3qfSvxS/aG8b/ABY8Qa5Na3M1vZB3RIgSfboea+fr6K/vb+zOqXbvDlg7Zz2rx3T7xbGJEj5Y8H8a9b8GaW+o3ls8kpW3EfI/vGvxLPM3qV6nPN7n7bWyjDYOlC9K0oq3L3Ps/wCC/hLTb3WbTyJWikhySF4PNfbGleGLiSBFeTMhHHHHFfMX7N3hWU6jYavOxMMYKL+lfc+mxZiAUf7v5V+pcJ4OpDDJvY/D+IcZCVZ8isjMisFjkywwKtLCjy4ckegqflnKsPl44FXIAA2BzX1dTE1Pb8sj5x4ekqHNFaFqFAihB6cVMLcMoOOaRAowTzT8Y6DivZwuOmo8rZ51fDRvdIbDGg2hvzqfjn1qdBg1IOtZ1aj9o4m8aXIkzO1n/kGz46hDXw/q0J8y6cHj+lfcPiAkabMf+ma/zr4c1Z1g3Guf7VfmHiEpqpFRWrPv+E6UpXdz50ml8y7APKBjj6V0EkYOmQrjOFWuQJySI+c9vWu7iFv/AGVF5mNkSAD3r+bKGIqwcYdEz7TEwg9e6Po34C+AINVsW1m/TKzgnYeoFfY+laBY2ESmGBUkA6gV8n/sy6xbQ2k+jW8p2W65CHpXvN78Rks7pLeQFVIPJr+tvBynRxOXwqYiOp+FcaZjPCUJ0sNe7R7OLiCBfnjJA9qs219DOmFUq3pXjK/ELSpgGkBYnpxXVeHfEWnaowFg4kA9a/T8TkmJo0vaYhWR8Dh8bRbV1Y7oTWx+S5jANRXLKYGVelQO8TP5ncVi6p4isNJVZLhgrN09vzrz6WFlUdl1OuvXXMoR1bKSX1hFFNE9y+Vjfj6IfevkT9oD4n6X4B8P/aHX9/cKUhz2r1L4l+MdNi0e5lW4ACDjBr83fiXqMvj3xHBZQu7LGwLhe1fHcZQfJyxjdtH2nCGGqTmqr+FHkXhSzuPEGp3upzSF5Jtu4nivpz4feD76BPPuoiGK+oryLQJJPD0cmm2amOQrje3Nb9z8VfFOnO0MsGFXAVjg1/MNGVSFdJbX/M/TuLIShSmqMdEz6YsLa4FsFt0JlHTjtXOeNfFdt4S0abUblt00YGEWuO0n4y3awRQ38G1RgFiP/r18n/GX4n+KfF0a2PhtGt7SFiHYZ5rXiHOqVPDuMpdDz8ly+pVrKXL7qPMtX1eXxt4m1LWyH2F2K56KAen/wBau/8Ahvpj3uuaU6bQJLiNgPox/pXiVmpis4zNwSSSf1r3H4HEHxbocmefPUf+hV/NfAuKqYrNajn9pH67xRgqOFy2k1p7t0fZ/h74Ia3dJFCWCbR1yOlRfFr9n7WNE+G+o6hpMBN0vJUA9xXv0VqbcCRCcNXTam8U2l3drcjckkbYHua/ds0qxpYSdKMkfzxluHjXr+2e7R/ODd2F3ps7Wl5G0c0Zwynsap7Tt3L8wrYvXe51ia4JyxdsmsQMr7ljIDD07Gv56rYn2d+p97bkpJ2sfqR+yn8co59Ph8I+Ibr/AFIJQ55+XPH1r9YbS9hu7GK5hYPHIoYEHIOa/mI8P65d+F9bttT0w+VJA4OPXBzzX7w/s9/Gy18e+F4La6lC3sMY3bj1OK+lw1dxilJdD4TPMjfxU13P1BhfbMytXzN8afGkd9cNoNlKQYgdyiuv1j4wW3h0lLh8bgcGvzf+KvxO0vxJrct1M0cqZJUdq0nJJ3PN9lz/ADJKx9FfDvSIvCs8l4n7mKcbVXoKh+NnizS28D3L2UpL4A6+teR6H8SbFJobeKFHZz0aucutVl1vU5EuFEYTlpD3pdnYqK9lG7tY8U1SWAyxvI+xicZPWqGT0xk9c16X4+8Dx6nYLJZt5bIP3SA9BXk7xhOLlcMPUda+b4gwFTEU2qT9T6bJcfSw7cqq0RbFwD5YRsbO1fqf+zTcfatC3DPXrX5SKjI/mQjD9s19Y/s06uNt1ZTngchRXb4TZk8NnMaUvhaOfixJVsBytn7bQJjPH8XFaqj2r4p8C/G/R44wl3cqrj3FfUvhfxhpfieASWcwbP0r96qPTY/PN3ZHpgjrUiCnYFNBrNI0sgooopgFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/Q/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/0f38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACimlsGnUxiQaAEZ8dqA/GTQRxmmnp0qHGXQLimXHam+eo61EwYVA7lT93NapaamLr23Ra+0L2FSCUGqSeKeremcVCqRvYqVS0eaxZaUCk874qqJ1btzUpya0aQo14taIsq2aXPNRoOOaeBSsaXH0U1adSYwooopAFFFFABSE4paQ9KAGVG2RzUoANMb0ptCTsRllzVeYbgWHBHepiuGBrI124FnplxPnG1Sial4IcVebsiuubo/Iz4t/bV+JV14L1iz0mzfytqnePY56fifpX5a6p+1L43uLmR7e/cFmJ6t/jX3H+3h4xXUvGNpoYfIiXBGa+EBEi/IvHvX5TnVGkq3Kmf1zwDl9B4ONXFL3n+A26ub2/b7ZfSNLKe7Emq37iLhj5oPatrwv4e1nxjqsGh6Ha+bNcEBccCv1U+EX7FVpFZQ6v4zfzg43CMYA/HP9KMvyZzfMzlz3inCYCzqLV9EflX8P/hN40+I2rwadoNjJIshHz7TjFfoZ4R/YF0S9KDxHetbBf8Anmznj2Jr7x8A/Cv4YfDsRpoFkklyvAlIV8f99CvatS0C0vrNJLURvkdCisM/lX0+HyqnBa6n5Nmni5jcTNRwsOVPqflbH/wTa0JXkeDWy+3gAyvz+ddFb/sFt4Nt2nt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KfUZijLjn1rrhICMFa+b/hn8VvDPjm0SeDKSqMFHHNeq/2vbMPkn69s173DufvFUlKMVE8PPsshha9lyqLN4NzinqTnmqSXluv+v6VN5tqv8a5r6ydCa+I8qOJoxf7w04yuKkPBqEzW6j/WKKrSaha7Dh1Oe2axkm0mjqjJNpJ3Lp3c0MpznFVFmWRdwbIFPV89RWC5lLz7moKxGpkZe4qSSEdqqvJIOAOPyrPmYnrSckmTyXJvJY9OKRlyOO9Vke4UYOKnEzf3Mcdaxm5J2ubxvHewLjbg0hAPFJlj1FBBqnzLdktcxZ4IwKfgVAjjpT88VqkKzJBkGn0xTzmn1SsxBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAf/9L9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAP/T/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/1P38ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD/9X9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA/9b9/KKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//X/fyiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q==";

// ─── TOKENS ────────────────────────────────────────────────────────────────────
const C = {
  crimson: "#8B1A1A",
  gold: "#C8922A",
  goldLight: "#F5D98C",
  cream: "#FDF6EC",
  parchment: "#F0E6D3",
  brown: "#3B1F0A",
  brownMid: "#6B3C18",
  muted: "#9A7252",
  white: "#FFFFFF",
  border: "#E2CCB0",
  lightBg: "#FAF3E8",
};

// ─── PRODUCTS DATA ─────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, category: "Shiro", icon: "🫘",
    name: { en: "Shiro Regular (500g)", am: "ሽሮ ተራ (500ግ)" },
    desc: { en: "Classic chickpea shiro — everyday household staple. Rich, consistent, hygienically packed.", am: "የቤት ሽሮ — ምቹ፣ ቋሚ ጥራት።" },
    ingredients: { en: "Chickpea flour, garlic, onion, spices", am: "ሽሮ ዱቄት፣ ነጭ ሽንኩርት፣ ሽንኩርት፣ ቅመም" },
    sizes: ["250g", "500g", "1kg"],
    price: 180, stock: 50,
  },
  {
    id: 2, category: "Shiro", icon: "🫘",
    name: { en: "Shiro Premium (500g)", am: "ፕሪሚየም ሽሮ (500ግ)" },
    desc: { en: "Premium blend with extra aromatic spices. Elevated flavour for special occasions.", am: "ምርጥ ቅመም ድብልቅ ሽሮ።" },
    ingredients: { en: "Premium chickpea, berbere spice, korarima, garlic", am: "ምርጥ ሽሮ፣ በርበሬ፣ ቆሮሬማ" },
    sizes: ["250g", "500g"],
    price: 220, stock: 35,
  },
  {
    id: 3, category: "Berbere", icon: "🌶️",
    name: { en: "Berbere Pure (250g)", am: "ንጹህ በርበሬ (250ግ)" },
    desc: { en: "Pure Ethiopian berbere — bold, complex, aromatic. The signature of our kitchen.", am: "ጠንካራ ባህላዊ በርበሬ።" },
    ingredients: { en: "Chili, korarima, fenugreek, rue, coriander, ginger, garlic", am: "ቅመም ዘሮች" },
    sizes: ["100g", "250g", "500g"],
    price: 220, stock: 60,
  },
  {
    id: 4, category: "Berbere", icon: "🌶️",
    name: { en: "Berbere Mixed (250g)", am: "ድብልቅ በርበሬ (250ግ)" },
    desc: { en: "Balanced blend — milder heat, full flavour. Suitable for all household members.", am: "ቀስ ያለ ቅመም ድብልቅ።" },
    ingredients: { en: "Mild chili, turmeric, ginger, fenugreek, salt", am: "ቀስ ቅመም ዘሮች" },
    sizes: ["250g", "500g"],
    price: 200, stock: 40,
  },
  {
    id: 5, category: "Mitmita", icon: "✨",
    name: { en: "Mitmita Red (150g)", am: "ቀይ ሚጥሚጣ (150ግ)" },
    desc: { en: "Fiery Ethiopian bird's eye chili blend — perfect for kitfo and tibs.", am: "ሙቀት ያለው ቀይ ሚጥሚጣ።" },
    ingredients: { en: "Bird's eye chili, korarima, clove, salt", am: "ቀይ ቅመም" },
    sizes: ["100g", "150g"],
    price: 160, stock: 45,
  },
  {
    id: 6, category: "Mitmita", icon: "✨",
    name: { en: "Mitmita Yellow (150g)", am: "ቢጫ ሚጥሚጣ (150ግ)" },
    desc: { en: "Golden turmeric-based mitmita — aromatic and warming.", am: "ቢጫ ሚጥሚጣ — ወርቃማ ቅመም።" },
    ingredients: { en: "Turmeric, pepper, ginger, garlic, salt", am: "ኩርኩም፣ ቅመሞች" },
    sizes: ["100g", "150g"],
    price: 155, stock: 30,
  },
  {
    id: 7, category: "Coffee", icon: "☕",
    name: { en: "Roasted Coffee (250g)", am: "የተቃጠለ ቡና (250ግ)" },
    desc: { en: "Single-origin Ethiopian coffee, traditionally roasted and ground on order.", am: "ባህላዊ ኢትዮጵያ ቡና።" },
    ingredients: { en: "100% Ethiopian arabica beans", am: "100% ኢትዮጵያ ቡና" },
    sizes: ["250g", "500g", "1kg"],
    price: 280, stock: 25,
  },
  {
    id: 8, category: "Coffee", icon: "☕",
    name: { en: "Ground Coffee (250g)", am: "የተፈጨ ቡና (250ግ)" },
    desc: { en: "Freshly ground Ethiopian coffee — medium roast, balanced aroma.", am: "ሰፈ ኢትዮጵያ ቡና።" },
    ingredients: { en: "100% Ethiopian arabica, medium ground", am: "100% ኢትዮጵያ ቡና" },
    sizes: ["250g", "500g"],
    price: 300, stock: 20,
  },
];

const ADMIN_PW = "mentewab2024";
const WHATSAPP = "+251929240101";
const PHONE = "+251 929 240 101";
const ADDRESS = "Bole 24, Addis Ababa";

const T = {
  en: {
    tagline: "Made by Mother's Hand!",
    heroSub: "Premium Ethiopian baltena — shiro, berbere, mitmita & coffee. Hygienically prepared, professionally packed, delivered fresh.",
    shopNow: "Shop Now",
    offer: "🎉 Free delivery in Addis Ababa for orders of 5kg and above!",
    featuredTitle: "Our Products",
    allProducts: "All Products",
    categories: { All: "All", Shiro: "Shiro", Berbere: "Berbere", Mitmita: "Mitmita", Coffee: "Coffee" },
    addToCart: "Add to Cart",
    orderWhatsApp: "Order via WhatsApp",
    inStock: "In Stock",
    outStock: "Out of Stock",
    cartTitle: "Your Cart",
    cartEmpty: "Your cart is empty.",
    total: "Total",
    checkout: "Checkout",
    remove: "Remove",
    continueShopping: "Continue Shopping",
    checkoutTitle: "Place Your Order",
    fullName: "Full Name",
    phone: "Phone Number",
    delivery: "Delivery Address",
    payment: "Payment Method",
    telebirr: "Telebirr",
    cbebirr: "CBE Birr",
    bank: "Bank Transfer",
    placeOrder: "Confirm Order",
    orderSuccess: "✅ Order received! We will contact you shortly on WhatsApp.",
    aboutTitle: "Our Story",
    aboutText: "Mentewab Baltena was founded on a simple truth: the flavours passed down through Ethiopian generations deserve a modern, trustworthy form. We take traditional shiro and berbere — the kind made in family kitchens — and produce them under rigorous hygiene standards, consistent formulations, and professional packaging. Our goal is to make authentic Ethiopian taste accessible, reliable, and export-ready.",
    qualityTitle: "Quality & Hygiene",
    qualityText: "Every batch is prepared in a controlled environment, with consistent ingredient ratios and packaging designed for freshness and durability. Repeatability is our promise.",
    deliveryTitle: "Delivery & Payment",
    freeDelivery: "Free delivery in Addis Ababa for 5kg+ orders",
    deliveryHours: "Delivery hours: Mon – Sat, 8am – 6pm",
    paymentMethods: "Payment: Telebirr · CBE Birr · Bank Transfer",
    trackNote: "After placing your order, our team will confirm via WhatsApp.",
    contactTitle: "Contact Us",
    nav: { home: "Home", shop: "Shop", cart: "Cart", contact: "Contact" },
    reviews: [
      { name: "Sara T.", text: "The shiro is exactly like homemade. I order every month.", rating: 5 },
      { name: "Dawit M.", text: "Berbere is incredible — bold and consistent every time.", rating: 5 },
      { name: "Liya K.", text: "Fast delivery and beautifully packaged. Very professional.", rating: 5 },
    ],
    ingredients: "Ingredients",
    sizes: "Available Sizes",
    deliveryInfo: "Delivery: Same-day in Addis Ababa (orders before 2pm)",
  },
  am: {
    tagline: "በእናት እጅ የተቀመመ!",
    heroSub: "ምርጥ ኢትዮጵያ ባልትና — ሽሮ፣ በርበሬ፣ ሚጥሚጣ እና ቡና። ንፅህናዊ ምርት፣ ሙያዊ ማሸጊያ።",
    shopNow: "አሁን ይግዙ",
    offer: "🎉 ከ5 ኪሎ በላይ ለሚደረጉ ትዕዛዞች ነፃ ቤት ዳሩ!",
    featuredTitle: "ምርቶቻችን",
    allProducts: "ሁሉም ምርቶች",
    categories: { All: "ሁሉም", Shiro: "ሽሮ", Berbere: "በርበሬ", Mitmita: "ሚጥሚጣ", Coffee: "ቡና" },
    addToCart: "ወደ ቅርጫት",
    orderWhatsApp: "WhatsApp ያዝዙ",
    inStock: "አለ",
    outStock: "የለም",
    cartTitle: "ቅርጫትዎ",
    cartEmpty: "ቅርጫትዎ ባዶ ነው።",
    total: "ጠቅላላ",
    checkout: "ወደ ክፍያ",
    remove: "አስወግድ",
    continueShopping: "ግዢ ቀጥሉ",
    checkoutTitle: "ትዕዛዝ ይስጡ",
    fullName: "ሙሉ ስም",
    phone: "ስልክ ቁጥር",
    delivery: "የማድረሻ አድራሻ",
    payment: "የክፍያ ዘዴ",
    telebirr: "ቴሌብር",
    cbebirr: "CBE ብር",
    bank: "ባንክ ዝውውር",
    placeOrder: "ትዕዛዝ ያረጋግጡ",
    orderSuccess: "✅ ትዕዛዝዎ ተቀብሏል! ብዙም ሳይቆይ WhatsApp ይደርሰዎታለን።",
    aboutTitle: "ታሪካችን",
    aboutText: "ምንትዋብ ባልትና ባህላዊ ሽሮ እና በርበሬ ዘመናዊ፣ ታማኝ መልክ ሊኖራቸው ይገባቸዋል ከሚል እምነት ተነስቶ ተቋቋሟ።",
    qualityTitle: "ጥራት እና ንፅህና",
    qualityText: "እያንዳንዱ ምርት ቁጥጥር ባለው ሂደት ይዘጋጃሉ።",
    deliveryTitle: "ቤት ዳሩ እና ክፍያ",
    freeDelivery: "ከ5 ኪሎ በላይ ለሚደረጉ ትዕዛዞች ነፃ ቤት ዳሩ",
    deliveryHours: "የቤት ዳሩ ሰዓት፦ ሰኞ – ቅዳሜ፣ ጠ. 8 – ከ. 6",
    paymentMethods: "ክፍያ፦ ቴሌብር · CBE ብር · ባንክ ዝውውር",
    trackNote: "ትዕዛዝ ካደረጉ በኋላ ቡድናችን WhatsApp ይደርስዎታሉ።",
    contactTitle: "ያግኙን",
    nav: { home: "ዋና", shop: "ምርቶች", cart: "ቅርጫት", contact: "አድራሻ" },
    reviews: [
      { name: "ሳራ ታ.", text: "ሽሮው እንደ ቤት ሽሮ ነው። ጥሩ ምርት ነው።", rating: 5 },
      { name: "ዳዊት ሜ.", text: "በርበሬው ድንቅ ነው — ሁልጊዜ ቋሚ ጥራት አለው።", rating: 5 },
      { name: "ሊያ ካ.", text: "ፈጣን ቤት ዳሩ እና ውብ ማሸጊያ። ሙያዊ ሥራ።", rating: 5 },
    ],
    ingredients: "ቅንጅቶች",
    sizes: "ያሉ መጠኖች",
    deliveryInfo: "ቤት ዳሩ፦ ጠ. 2 ሰዓት ካዘዙ የዕለቱ ቤት ዳሩ",
  },
};

// ─── STYLES ────────────────────────────────────────────────────────────────────
const S = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Ethiopic:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; -webkit-tap-highlight-color: transparent; }
body { font-family: 'Inter', sans-serif; background: ${C.cream}; color: ${C.brown}; overflow-x: hidden; padding-bottom: 72px; }

/* NAV */
.topnav {
  position: sticky; top: 0; z-index: 200;
  background: ${C.crimson};
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 16px; height: 56px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.2);
}
.nav-brand { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.nav-logo { width: 38px; height: 38px; object-fit: contain; border-radius: 50%; background: white; }
.nav-title { color: ${C.goldLight}; font-size: 0.9rem; font-weight: 700; letter-spacing: 0.02em; line-height: 1.2; }
.nav-sub { color: rgba(255,255,255,0.7); font-size: 0.65rem; }
.nav-right { display: flex; align-items: center; gap: 10px; }
.lang-toggle { display: flex; border: 1px solid rgba(255,255,255,0.3); border-radius: 4px; overflow: hidden; }
.lang-btn { padding: 4px 8px; background: none; border: none; color: rgba(255,255,255,0.7); font-size: 0.7rem; cursor: pointer; }
.lang-btn.active { background: ${C.gold}; color: ${C.brown}; font-weight: 700; }
.cart-icon-btn { position: relative; background: none; border: none; cursor: pointer; color: white; padding: 4px; }
.cart-badge { position: absolute; top: -4px; right: -4px; background: ${C.gold}; color: ${C.brown}; width: 18px; height: 18px; border-radius: 50%; font-size: 0.6rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.wa-float { position: fixed; bottom: 84px; right: 16px; z-index: 300; background: #25D366; color: white; border: none; width: 52px; height: 52px; border-radius: 50%; font-size: 1.4rem; cursor: pointer; box-shadow: 0 4px 16px rgba(37,211,102,0.5); display: flex; align-items: center; justify-content: center; }

/* BOTTOM NAV */
.bottom-nav {
  position: fixed; bottom: 0; left: 0; right: 0; z-index: 200;
  background: ${C.brown};
  display: flex; height: 64px;
  border-top: 2px solid ${C.gold};
}
.bn-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; border: none; background: none; color: rgba(255,255,255,0.5); gap: 2px; position: relative; }
.bn-item.active { color: ${C.gold}; }
.bn-icon { font-size: 1.2rem; }
.bn-label { font-size: 0.6rem; letter-spacing: 0.05em; }
.bn-badge { position: absolute; top: 8px; right: calc(50% - 16px); background: ${C.crimson}; color: white; width: 16px; height: 16px; border-radius: 50%; font-size: 0.55rem; font-weight: 800; display: flex; align-items: center; justify-content: center; }

/* HERO */
.hero {
  background: linear-gradient(160deg, ${C.crimson} 0%, #5C0F0F 55%, ${C.brown} 100%);
  padding: 28px 20px 32px;
  position: relative; overflow: hidden;
}
.hero::before {
  content: ''; position: absolute; inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}
.hero-logo { width: 90px; height: 90px; object-fit: contain; border-radius: 50%; background: white; margin-bottom: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); position: relative; }
.hero-tag { display: inline-block; background: rgba(200,146,42,0.2); border: 1px solid rgba(200,146,42,0.4); color: ${C.goldLight}; font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 3px 8px; border-radius: 20px; margin-bottom: 10px; }
.hero-title { font-size: 1.8rem; font-weight: 800; color: white; line-height: 1.15; margin-bottom: 8px; }
.hero-title span { color: ${C.gold}; }
.hero-amharic { font-family: 'Noto Serif Ethiopic', serif; color: rgba(255,255,255,0.6); font-size: 0.85rem; margin-bottom: 12px; }
.hero-sub { color: rgba(255,255,255,0.75); font-size: 0.85rem; line-height: 1.6; margin-bottom: 20px; }
.hero-cta { background: ${C.gold}; color: ${C.brown}; border: none; padding: 13px 28px; font-size: 0.95rem; font-weight: 700; border-radius: 4px; cursor: pointer; letter-spacing: 0.03em; }

/* OFFER BANNER */
.offer-banner { background: ${C.gold}; color: ${C.brown}; text-align: center; padding: 10px 16px; font-size: 0.8rem; font-weight: 600; }

/* SECTIONS */
.section { padding: 24px 16px; }
.sec-title { font-size: 1.15rem; font-weight: 700; color: ${C.brown}; margin-bottom: 4px; }
.sec-divider { width: 36px; height: 3px; background: ${C.crimson}; margin: 6px 0 16px; border-radius: 2px; }

/* CATEGORIES */
.cat-scroll { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 4px; margin-bottom: 16px; -ms-overflow-style: none; scrollbar-width: none; }
.cat-scroll::-webkit-scrollbar { display: none; }
.cat-chip { white-space: nowrap; padding: 7px 16px; border-radius: 20px; border: 1px solid ${C.border}; background: white; color: ${C.brownMid}; font-size: 0.8rem; font-weight: 500; cursor: pointer; flex-shrink: 0; transition: all 0.15s; }
.cat-chip.active { background: ${C.crimson}; color: white; border-color: ${C.crimson}; }

/* PRODUCT GRID */
.product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.product-card { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.07); cursor: pointer; transition: transform 0.15s; active }
.product-card:active { transform: scale(0.98); }
.product-img { width: 100%; height: 100px; background: linear-gradient(135deg, ${C.parchment}, ${C.border}); display: flex; align-items: center; justify-content: center; font-size: 2.8rem; }
.product-body { padding: 10px; }
.product-cat { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.1em; color: ${C.crimson}; font-weight: 700; margin-bottom: 2px; }
.product-name { font-size: 0.82rem; font-weight: 600; color: ${C.brown}; line-height: 1.3; margin-bottom: 4px; }
.product-price { font-size: 0.95rem; font-weight: 700; color: ${C.crimson}; }
.product-price span { font-size: 0.7rem; color: ${C.muted}; font-weight: 400; }
.product-stock { display: inline-block; font-size: 0.6rem; padding: 1px 6px; border-radius: 10px; margin-top: 2px; }
.in-stock { background: rgba(139,26,26,0.1); color: ${C.crimson}; }
.out-stock { background: #fee; color: #c00; }
.add-btn { width: 100%; margin-top: 8px; background: ${C.crimson}; color: white; border: none; padding: 8px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; cursor: pointer; transition: background 0.15s; }
.add-btn:disabled { background: #ccc; cursor: not-allowed; }
.add-btn:not(:disabled):active { background: #6B0F0F; }

/* PRODUCT DETAIL */
.product-detail { padding: 0 16px 24px; }
.product-detail-hero { width: 100%; height: 180px; background: linear-gradient(135deg, ${C.parchment}, ${C.border}); display: flex; align-items: center; justify-content: center; font-size: 5rem; border-radius: 12px; margin-bottom: 16px; }
.detail-cat { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.12em; color: ${C.crimson}; font-weight: 700; }
.detail-name { font-size: 1.3rem; font-weight: 700; color: ${C.brown}; margin: 4px 0; }
.detail-price { font-size: 1.6rem; font-weight: 800; color: ${C.crimson}; }
.detail-section { margin-top: 16px; }
.detail-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: ${C.muted}; font-weight: 600; margin-bottom: 4px; }
.detail-text { font-size: 0.9rem; line-height: 1.65; color: ${C.brownMid}; }
.size-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px; }
.size-chip { padding: 4px 10px; border: 1px solid ${C.border}; border-radius: 4px; font-size: 0.75rem; color: ${C.brownMid}; }
.detail-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 20px; }
.btn-primary { background: ${C.crimson}; color: white; border: none; padding: 13px; border-radius: 6px; font-weight: 700; font-size: 0.85rem; cursor: pointer; }
.btn-wa { background: #25D366; color: white; border: none; padding: 13px; border-radius: 6px; font-weight: 700; font-size: 0.85rem; cursor: pointer; }
.delivery-info-box { background: ${C.parchment}; border-left: 3px solid ${C.gold}; padding: 10px 12px; border-radius: 0 4px 4px 0; margin-top: 12px; font-size: 0.8rem; color: ${C.brownMid}; }

/* CART */
.cart-wrap { padding: 0 16px 24px; }
.cart-item { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-bottom: 1px solid ${C.border}; }
.cart-item-icon { font-size: 1.8rem; width: 44px; height: 44px; background: ${C.parchment}; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.cart-item-info { flex: 1; }
.cart-item-name { font-size: 0.85rem; font-weight: 600; color: ${C.brown}; }
.cart-item-price { font-size: 0.75rem; color: ${C.muted}; margin-top: 2px; }
.qty-row { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
.qty-btn { width: 26px; height: 26px; border: 1px solid ${C.border}; background: none; cursor: pointer; border-radius: 4px; font-size: 1rem; display: flex; align-items: center; justify-content: center; color: ${C.brown}; }
.qty-val { font-size: 0.85rem; font-weight: 600; min-width: 20px; text-align: center; }
.cart-remove { background: none; border: none; color: ${C.muted}; font-size: 0.7rem; cursor: pointer; padding: 0; margin-left: 4px; }
.cart-total-row { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; font-weight: 700; font-size: 1.05rem; border-top: 2px solid ${C.brown}; margin-top: 4px; }
.btn-full { width: 100%; padding: 14px; border: none; border-radius: 6px; font-size: 0.95rem; font-weight: 700; cursor: pointer; margin-top: 8px; }
.btn-checkout { background: ${C.crimson}; color: white; }
.btn-continue { background: none; border: 1px solid ${C.brown}; color: ${C.brown}; margin-top: 6px; }

/* CHECKOUT */
.checkout-wrap { padding: 0 16px 24px; }
.form-group { margin-bottom: 14px; }
.form-label { display: block; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: ${C.brown}; margin-bottom: 5px; }
.form-input { width: 100%; padding: 11px 13px; border: 1px solid ${C.border}; border-radius: 6px; font-family: 'Inter', sans-serif; font-size: 0.9rem; color: ${C.brown}; background: white; outline: none; }
.form-input:focus { border-color: ${C.crimson}; }
.pay-options { display: flex; gap: 8px; flex-wrap: wrap; }
.pay-opt { padding: 9px 14px; border: 1px solid ${C.border}; background: white; border-radius: 6px; font-size: 0.8rem; cursor: pointer; font-family: 'Inter', sans-serif; }
.pay-opt.selected { border-color: ${C.crimson}; background: rgba(139,26,26,0.05); color: ${C.crimson}; font-weight: 700; }
.order-summary { background: ${C.parchment}; border-radius: 8px; padding: 12px; margin: 14px 0; }
.order-sum-title { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: ${C.muted}; margin-bottom: 6px; }
.order-sum-item { display: flex; justify-content: space-between; font-size: 0.82rem; padding: 2px 0; }
.order-sum-total { display: flex; justify-content: space-between; font-weight: 700; font-size: 0.95rem; padding-top: 8px; border-top: 1px solid ${C.border}; margin-top: 6px; }
.success-box { background: linear-gradient(135deg, ${C.crimson}, #6B0F0F); color: white; padding: 24px 20px; border-radius: 10px; text-align: center; margin: 20px 0; font-size: 1rem; line-height: 1.6; }

/* ABOUT */
.about-wrap { padding: 0 16px 24px; }
.about-hero { background: linear-gradient(135deg, ${C.crimson} 0%, ${C.brown} 100%); border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px; }
.about-hero img { width: 80px; height: 80px; object-fit: contain; border-radius: 50%; background: white; margin-bottom: 12px; }
.about-hero-title { color: ${C.goldLight}; font-size: 1.1rem; font-weight: 700; }
.about-hero-slogan { color: rgba(255,255,255,0.7); font-family: 'Noto Serif Ethiopic', serif; font-size: 0.8rem; margin-top: 6px; }
.about-text { font-size: 0.9rem; line-height: 1.75; color: ${C.brownMid}; margin-bottom: 20px; }
.quality-card { background: white; border-radius: 10px; padding: 16px; margin-bottom: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.quality-title { font-weight: 700; color: ${C.brown}; margin-bottom: 6px; font-size: 0.95rem; }
.quality-text { font-size: 0.85rem; color: ${C.brownMid}; line-height: 1.65; }
.values-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px; }
.value-card { background: white; border-radius: 10px; padding: 14px 12px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.value-icon { font-size: 1.8rem; margin-bottom: 6px; }
.value-label { font-size: 0.78rem; font-weight: 600; color: ${C.brown}; }

/* REVIEWS */
.reviews-scroll { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 4px; -ms-overflow-style: none; scrollbar-width: none; }
.reviews-scroll::-webkit-scrollbar { display: none; }
.review-card { min-width: 240px; background: white; border-radius: 10px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); flex-shrink: 0; }
.review-stars { color: ${C.gold}; font-size: 0.8rem; margin-bottom: 8px; }
.review-text { font-size: 0.82rem; color: ${C.brownMid}; line-height: 1.6; margin-bottom: 8px; font-style: italic; }
.review-name { font-size: 0.75rem; font-weight: 600; color: ${C.brown}; }

/* CONTACT */
.contact-wrap { padding: 0 16px 24px; }
.contact-item { display: flex; align-items: center; gap: 12px; background: white; border-radius: 10px; padding: 14px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); }
.contact-icon { font-size: 1.4rem; width: 42px; height: 42px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.contact-icon.phone { background: rgba(139,26,26,0.1); }
.contact-icon.location { background: rgba(200,146,42,0.1); }
.contact-icon.wa { background: rgba(37,211,102,0.1); }
.contact-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.06em; color: ${C.muted}; }
.contact-val { font-size: 0.9rem; font-weight: 600; color: ${C.brown}; }
.social-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 16px; }
.social-btn { background: white; border: 1px solid ${C.border}; border-radius: 8px; padding: 10px 6px; text-align: center; cursor: pointer; font-size: 0.75rem; font-weight: 600; color: ${C.brown}; box-shadow: 0 2px 6px rgba(0,0,0,0.04); }

/* DELIVERY INFO */
.delivery-wrap { padding: 0 16px 24px; }
.delivery-card { background: white; border-radius: 10px; padding: 16px; margin-bottom: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); border-left: 3px solid ${C.crimson}; }
.delivery-card-title { font-weight: 700; font-size: 0.9rem; color: ${C.brown}; margin-bottom: 4px; }
.delivery-card-text { font-size: 0.85rem; color: ${C.brownMid}; line-height: 1.65; }

/* FOOTER */
.footer { background: ${C.brown}; padding: 20px 16px; text-align: center; }
.footer-brand { color: ${C.gold}; font-size: 1rem; font-weight: 700; margin-bottom: 4px; }
.footer-sub { color: rgba(255,255,255,0.4); font-size: 0.7rem; }

/* BACK BUTTON */
.back-btn { display: flex; align-items: center; gap: 6px; background: none; border: none; color: ${C.crimson}; font-size: 0.85rem; font-weight: 600; cursor: pointer; padding: 14px 16px 8px; }
`;

// ─── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang] = useState("en");
  const [page, setPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cat, setCat] = useState("All");
  const [cart, setCart] = useState([]);
  const [checkoutForm, setCheckoutForm] = useState({ name: "", phone: "", address: "", payment: "telebirr" });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [prevPage, setPrevPage] = useState(null);
  const t = T[lang];

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const navigate = (p, prev = null) => {
    setPrevPage(prev || page);
    setPage(p);
    window.scrollTo(0, 0);
  };

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i).filter(i => !(i.id === id && i.qty + delta < 1)));
  };

  const placeOrder = () => {
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address) return;
    setOrderPlaced(true);
    setCart([]);
    setTimeout(() => { setOrderPlaced(false); setCheckoutForm({ name: "", phone: "", address: "", payment: "telebirr" }); navigate("home"); }, 4000);
  };

  const openWhatsApp = (msg = "Hello! I'd like to order from Mentewab Baltena.") => {
    const url = `https://wa.me/${WHATSAPP.replace("+", "")}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const filteredProducts = cat === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);

  return (
    <>
      <style>{S}</style>

      {/* TOP NAV */}
      <nav className="topnav">
        <div className="nav-brand" onClick={() => navigate("home")}>
          <img src={LOGO_B64} alt="Mentewab Baltena" className="nav-logo" />
          <div>
            <div className="nav-title">Mentewab Baltena</div>
            <div className="nav-sub">ምንትዋብ ባልትና</div>
          </div>
        </div>
        <div className="nav-right">
          <div className="lang-toggle">
            <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => setLang("en")}>EN</button>
            <button className={`lang-btn${lang === "am" ? " active" : ""}`} onClick={() => setLang("am")}>አማ</button>
          </div>
          <button className="cart-icon-btn" onClick={() => navigate("cart")}>
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </nav>

      {/* WHATSAPP FLOAT */}
      <button className="wa-float" onClick={() => openWhatsApp()}>💬</button>

      {/* ── HOME PAGE ── */}
      {page === "home" && (
        <>
          <div className="hero">
            <img src={LOGO_B64} alt="logo" className="hero-logo" />
            <div className="hero-tag">Premium Ethiopian Spices & Coffee</div>
            <h1 className="hero-title">{t.tagline.split("!")[0]}<span>!</span></h1>
            <div className="hero-amharic">ምንትዋብ ባልትና — {lang === "en" ? "Made by Mother's Hand" : "በእናት እጅ የተቀመመ"}</div>
            <p className="hero-sub">{t.heroSub}</p>
            <button className="hero-cta" onClick={() => navigate("shop")}>{t.shopNow} →</button>
          </div>

          <div className="offer-banner">{t.offer}</div>

          {/* Featured Products */}
          <div className="section">
            <div className="sec-title">{t.featuredTitle}</div>
            <div className="sec-divider" />
            <div className="cat-scroll">
              {Object.keys(t.categories).map(k => (
                <button key={k} className={`cat-chip${cat === k ? " active" : ""}`} onClick={() => { setCat(k); navigate("shop"); }}>
                  {t.categories[k]}
                </button>
              ))}
            </div>
            <div className="product-grid">
              {PRODUCTS.slice(0, 4).map(p => (
                <ProductCard key={p.id} p={p} lang={lang} t={t} onAdd={addToCart} onClick={() => { setSelectedProduct(p); navigate("product", "home"); }} />
              ))}
            </div>
            <button className="btn-full btn-continue" onClick={() => navigate("shop")} style={{ marginTop: 14, borderRadius: 6 }}>
              {t.allProducts} →
            </button>
          </div>

          {/* Reviews */}
          <div className="section" style={{ paddingTop: 0 }}>
            <div className="sec-title">⭐ Customer Reviews</div>
            <div className="sec-divider" />
            <div className="reviews-scroll">
              {t.reviews.map((r, i) => (
                <div className="review-card" key={i}>
                  <div className="review-stars">{"★".repeat(r.rating)}</div>
                  <div className="review-text">"{r.text}"</div>
                  <div className="review-name">— {r.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="footer">
            <div className="footer-brand">Mentewab Baltena</div>
            <div className="footer-sub">© {new Date().getFullYear()} · Bole 24, Addis Ababa · {PHONE}</div>
          </div>
        </>
      )}

      {/* ── SHOP PAGE ── */}
      {page === "shop" && (
        <div className="section">
          <div className="sec-title">{t.allProducts}</div>
          <div className="sec-divider" />
          <div className="cat-scroll">
            {Object.keys(t.categories).map(k => (
              <button key={k} className={`cat-chip${cat === k ? " active" : ""}`} onClick={() => setCat(k)}>
                {t.categories[k]}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {filteredProducts.map(p => (
              <ProductCard key={p.id} p={p} lang={lang} t={t} onAdd={addToCart} onClick={() => { setSelectedProduct(p); navigate("product", "shop"); }} />
            ))}
          </div>
        </div>
      )}

      {/* ── PRODUCT DETAIL ── */}
      {page === "product" && selectedProduct && (
        <>
          <button className="back-btn" onClick={() => navigate(prevPage || "shop")}>← Back</button>
          <div className="product-detail">
            <div className="product-detail-hero">{selectedProduct.icon}</div>
            <div className="detail-cat">{selectedProduct.category}</div>
            <div className="detail-name">{selectedProduct.name[lang]}</div>
            <div className="detail-price">ETB {selectedProduct.price} <span style={{ fontSize: "0.8rem", color: C.muted, fontWeight: 400 }}>/ pack</span></div>
            <span className={`product-stock ${selectedProduct.stock > 0 ? "in-stock" : "out-stock"}`}>
              {selectedProduct.stock > 0 ? t.inStock : t.outStock}
            </span>

            <div className="detail-section">
              <div className="detail-label">{t.ingredients === "Ingredients" ? "Description" : "መግለጫ"}</div>
              <div className="detail-text">{selectedProduct.desc[lang]}</div>
            </div>
            <div className="detail-section">
              <div className="detail-label">{t.ingredients}</div>
              <div className="detail-text">{selectedProduct.ingredients[lang]}</div>
            </div>
            <div className="detail-section">
              <div className="detail-label">{t.sizes}</div>
              <div className="size-chips">
                {selectedProduct.sizes.map(s => <span className="size-chip" key={s}>{s}</span>)}
              </div>
            </div>
            <div className="delivery-info-box">📦 {t.deliveryInfo}</div>

            <div className="detail-actions">
              <button className="btn-primary" disabled={selectedProduct.stock === 0} onClick={() => { addToCart(selectedProduct); navigate("cart"); }}>
                {t.addToCart}
              </button>
              <button className="btn-wa" onClick={() => openWhatsApp(`Hello! I'd like to order: ${selectedProduct.name.en} (ETB ${selectedProduct.price})`)}>
                💬 WhatsApp
              </button>
            </div>
          </div>
        </>
      )}

      {/* ── CART ── */}
      {page === "cart" && (
        <div className="cart-wrap" style={{ paddingTop: 16 }}>
          <div className="sec-title">{t.cartTitle}</div>
          <div className="sec-divider" />
          {cart.length === 0 ? (
            <div style={{ color: C.muted, marginBottom: 16, fontSize: "0.9rem" }}>{t.cartEmpty}</div>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-icon">{item.icon}</div>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name[lang]}</div>
                    <div className="cart-item-price">ETB {item.price} × {item.qty} = ETB {item.price * item.qty}</div>
                    <div className="qty-row">
                      <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                      <span className="qty-val">{item.qty}</span>
                      <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
                      <button className="cart-remove" onClick={() => setCart(c => c.filter(i => i.id !== item.id))}>{t.remove}</button>
                    </div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem", flexShrink: 0 }}>ETB {item.price * item.qty}</div>
                </div>
              ))}
              <div className="cart-total-row">
                <span>{t.total}</span>
                <span style={{ color: C.crimson }}>ETB {cartTotal.toLocaleString()}</span>
              </div>
              <button className="btn-full btn-checkout" onClick={() => navigate("checkout")}>{t.checkout}</button>
            </>
          )}
          <button className="btn-full btn-continue" onClick={() => navigate("shop")}>{t.continueShopping}</button>
        </div>
      )}

      {/* ── CHECKOUT ── */}
      {page === "checkout" && (
        <div className="checkout-wrap" style={{ paddingTop: 16 }}>
          <div className="sec-title">{t.checkoutTitle}</div>
          <div className="sec-divider" />
          {orderPlaced ? (
            <div className="success-box">{t.orderSuccess}</div>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label">{t.fullName}</label>
                <input className="form-input" value={checkoutForm.name} onChange={e => setCheckoutForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">{t.phone}</label>
                <input className="form-input" type="tel" value={checkoutForm.phone} onChange={e => setCheckoutForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">{t.delivery}</label>
                <input className="form-input" value={checkoutForm.address} onChange={e => setCheckoutForm(f => ({ ...f, address: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">{t.payment}</label>
                <div className="pay-options">
                  {["telebirr", "cbebirr", "bank"].map(m => (
                    <button key={m} className={`pay-opt${checkoutForm.payment === m ? " selected" : ""}`} onClick={() => setCheckoutForm(f => ({ ...f, payment: m }))}>
                      {t[m]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="order-summary">
                <div className="order-sum-title">Order Summary</div>
                {cart.map(item => (
                  <div className="order-sum-item" key={item.id}>
                    <span>{item.name.en} ×{item.qty}</span>
                    <span>ETB {item.price * item.qty}</span>
                  </div>
                ))}
                <div className="order-sum-total">
                  <span>{t.total}</span>
                  <span>ETB {cartTotal.toLocaleString()}</span>
                </div>
              </div>
              <button className="btn-full btn-checkout" onClick={placeOrder}>{t.placeOrder}</button>
            </>
          )}
        </div>
      )}

      {/* ── CONTACT PAGE ── */}
      {page === "contact" && (
        <div className="contact-wrap" style={{ paddingTop: 16 }}>
          <div className="sec-title">{t.contactTitle}</div>
          <div className="sec-divider" />

          <div className="contact-item">
            <div className="contact-icon phone">📞</div>
            <div>
              <div className="contact-label">Phone</div>
              <div className="contact-val">{PHONE}</div>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-icon location">📍</div>
            <div>
              <div className="contact-label">Address</div>
              <div className="contact-val">{ADDRESS}</div>
            </div>
          </div>
          <button className="contact-item" style={{ width: "100%", cursor: "pointer", background: "white", border: "none", borderRadius: 10, textAlign: "left" }} onClick={() => openWhatsApp()}>
            <div className="contact-icon wa">💬</div>
            <div>
              <div className="contact-label">WhatsApp</div>
              <div className="contact-val">{WHATSAPP}</div>
            </div>
          </button>

          <div className="sec-title" style={{ marginTop: 20 }}>Follow Us</div>
          <div className="sec-divider" />
          <div className="social-grid">
            {["📸 Instagram", "🎵 TikTok", "👍 Facebook", "📱 Telegram", "▶️ YouTube", "🌐 Website"].map(s => (
              <button className="social-btn" key={s}>{s}</button>
            ))}
          </div>

          <div className="sec-title" style={{ marginTop: 20 }}>{t.deliveryTitle}</div>
          <div className="sec-divider" />
          <div className="delivery-card">
            <div className="delivery-card-title">🚚 {t.freeDelivery}</div>
          </div>
          <div className="delivery-card">
            <div className="delivery-card-title">🕐 {t.deliveryHours}</div>
          </div>
          <div className="delivery-card">
            <div className="delivery-card-title">💳 {t.paymentMethods}</div>
          </div>
          <div className="delivery-card">
            <div className="delivery-card-title">📲 {t.trackNote}</div>
          </div>

          <div className="about-wrap" style={{ padding: "20px 0 0" }}>
            <div className="sec-title">{t.aboutTitle}</div>
            <div className="sec-divider" />
            <div className="about-hero">
              <img src={LOGO_B64} alt="logo" />
              <div className="about-hero-title">Mentewab Baltena</div>
              <div className="about-hero-slogan">ምንትዋብ ባልትና — በእናት እጅ የተቀመመ</div>
            </div>
            <p className="about-text">{t.aboutText}</p>
            <div className="quality-card">
              <div className="quality-title">🏭 {t.qualityTitle}</div>
              <div className="quality-text">{t.qualityText}</div>
            </div>
            <div className="values-grid">
              {[["🌿", "Authentic Ingredients"], ["🏭", "Hygienic Production"], ["📦", "Export-Ready Packaging"], ["🌍", "Cultural Heritage"]].map(([icon, label]) => (
                <div className="value-card" key={label}>
                  <div className="value-icon">{icon}</div>
                  <div className="value-label">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM NAV */}
      <nav className="bottom-nav">
        {[
          { id: "home", icon: "🏠", label: t.nav.home },
          { id: "shop", icon: "🛍️", label: t.nav.shop },
          { id: "cart", icon: "🛒", label: t.nav.cart, badge: cartCount },
          { id: "contact", icon: "📞", label: t.nav.contact },
        ].map(item => (
          <button key={item.id} className={`bn-item${page === item.id ? " active" : ""}`} onClick={() => navigate(item.id)}>
            {item.badge > 0 && <span className="bn-badge">{item.badge}</span>}
            <span className="bn-icon">{item.icon}</span>
            <span className="bn-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}

function ProductCard({ p, lang, t, onAdd, onClick }) {
  return (
    <div className="product-card" onClick={onClick}>
      <div className="product-img">{p.icon}</div>
      <div className="product-body">
        <div className="product-cat">{p.category}</div>
        <div className="product-name">{p.name[lang]}</div>
        <div className="product-price">ETB {p.price} <span>/ pack</span></div>
        <span className={`product-stock ${p.stock > 0 ? "in-stock" : "out-stock"}`}>
          {p.stock > 0 ? t.inStock : t.outStock}
        </span>
        <button className="add-btn" disabled={p.stock === 0}
          onClick={e => { e.stopPropagation(); onAdd(p); }}>
          {t.addToCart}
        </button>
      </div>
    </div>
  );
}
