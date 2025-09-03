const galleries = {
    gaza: ['images/gaza1.jpg', 'images/gaza2.jpg'],
    sudan: ['images/sudan1.jpg', 'images/sudan2.jpg'],
    haiti: ['images/haiti1.jpg', 'images/haiti2.jpg'],
    syria: ['images/syria1.jpg', 'images/syria2.jpg']
};

let indices = { gaza: 0, sudan: 0, haiti: 0, syria: 0 };

function changeImage(region, direction) {
    const imgs = galleries[region];
    indices[region] = (indices[region] + direction + imgs.length) % imgs.length;
    document.getElementById(`${region}-img`).src = imgs[indices[region]];
}

document.querySelectorAll('.region').forEach(section => {
    const imgId = section.querySelector('img').id;
    const region = imgId.split('-')[0];
    section.querySelector('.prev-btn').onclick = () => changeImage(region, -1);
    section.querySelector('.next-btn').onclick = () => changeImage(region, 1);
});
