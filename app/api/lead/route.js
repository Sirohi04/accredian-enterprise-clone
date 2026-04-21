export async function POST(req) {
  try {
    const data = await req.json();

    console.log("Lead data received:", data);

    return Response.json({
      success: true,
      message: "Lead submitted successfully",
      data,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Something went wrong",
      },
      { status: 500 }
    );
  }
}