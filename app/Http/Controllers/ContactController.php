<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
   
    public function send(Request $request)
    {
        // Validate the form data
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'message' => 'required|string',
        ]);

        // Store the message in the database
        Faq::create($validated);

        // Return a success message to the frontend
        return redirect()->back()->with('success', 'تم إرسال رسالتك بنجاح!');
    }


}
