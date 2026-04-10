varying vec3 vUv;
varying float vTime;
varying float vZ;
uniform sampler2D u_texture;

float map(float value, float oldMin, float oldMax, float newMin, float newMax) {
    return newMin + (newMax - newMin) * (value - oldMin) / (oldMax - oldMin);
}

void main()
{
	vec3 colorA = vec3(.6, 0.17, 0.17);
    vec3 colorB = vec3(0.17, 0.8, .6); 
    // vec3 color = mix(colorA, colorB, vUv.x * vUv.y);
    float alpha = 0.15;
    vec3 color = vec3(0.6039, 0.3765, 0.0275);


    gl_FragColor = vec4( color, alpha);
    vec4 texColor = texture(u_texture, gl_PointCoord);
}